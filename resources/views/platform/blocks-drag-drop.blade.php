<script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js"></script>

<script>
    class WorkBlocksManager {
        constructor() {
            this.sortable = null;
            this.initAttempts = 0;
            this.maxAttempts = 10;
            this.init();
        }

        init() {
            console.log('[WorkBlocksManager] init');
            // Попытка инициализации сразу и через события Orchid / DOM
            this.tryInitialize();

            // Когда Orchid подгружает содержимое через AJAX, триггерит события; слушаем несколько вариантов
            document.addEventListener('orchid:ajax:success', () => {
                console.log('[WorkBlocksManager] orchid:ajax:success');
                setTimeout(() => this.tryInitialize(true), 120);
            });

            // Подстраховка: слушаем изменения DOM (когда Orchid вставляет аккордеон)
            const observer = new MutationObserver((mutations) => {
                for (const m of mutations) {
                    if (m.addedNodes && m.addedNodes.length) {
                        // если появился .accordion элемент, пробуем инициализировать
                        const accordion = document.querySelector('.accordion');
                        if (accordion) {
                            console.log('[WorkBlocksManager] MutationObserver noticed .accordion added');
                            setTimeout(() => this.tryInitialize(true), 100);
                            break;
                        }
                    }
                }
            });
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });

            // Инициализация при показе таба (Orchid)
            document.addEventListener('show.tab', () => {
                console.log('[WorkBlocksManager] show.tab');
                setTimeout(() => this.tryInitialize(true), 200);
            });

            // fallback: когда окно полностью загружено
            window.addEventListener('load', () => {
                console.log('[WorkBlocksManager] window.load');
                setTimeout(() => this.tryInitialize(true), 200);
            });
        }

        tryInitialize(force = false) {
            // Позволяем несколько попыток (Orchid может вставлять DOM чуть позже)
            if (!force && this.initAttempts >= this.maxAttempts) {
                console.warn('[WorkBlocksManager] max init attempts reached');
                return;
            }
            this.initAttempts++;
            this.initializeSortable();
        }

        initializeSortable() {
            const accordion = document.querySelector('.accordion');

            if (!accordion) {
                console.log('[WorkBlocksManager] Accordion not found, will retry...');
                setTimeout(() => this.tryInitialize(true), 300);
                return;
            }

            // Родитель, который содержит .accordion-item элементы.
            // Часто структура Bootstrap: .accordion > .accordion-item*
            const listContainer = accordion; // можно точнее: accordion.querySelector('.accordion-list') если есть
            // Уничтожаем старый инстанс если был
            if (this.sortable) {
                try {
                    this.sortable.destroy();
                } catch (e) {
                    /* ignore */ }
                this.sortable = null;
            }

            console.log('[WorkBlocksManager] Creating Sortable on', listContainer);

            this.sortable = new Sortable(listContainer, {
                animation: 150,
                draggable: '.accordion-item'
            });

            console.log('[WorkBlocksManager] Sortable initialized');
        }

        collapseAllAccordions() {
            // Кликаем на все заголовки, которые открыты (Bootstrap-style)
            const openHeadings = document.querySelectorAll('.accordion .accordion-item .accordion-heading:not(.collapsed)');
            openHeadings.forEach(h => {
                try {
                    h.click();
                } catch (e) {
                    /* ignore */ }
            });
        }

        updateBlockOrders() {
            // Ставим order в hidden inputs с id block-order-<id>
            const items = Array.from(document.querySelectorAll('.accordion .accordion-item'));
            console.log('[WorkBlocksManager] updateBlockOrders — items:', items.length);

            items.forEach((item, index) => {
                // Поиск input order по id, который вы ставите на сервере: block-order-<id>
                // Ищем сначала поле id блока (input с id="block-id-<id>")
                const idInput = item.querySelector('input[id^="block-id-"], input[name$="[id]"]');
                let blockId = null;

                if (idInput) {
                    // если idInput имеет id="block-id-123", берем число из id
                    if (idInput.id && idInput.id.startsWith('block-id-')) {
                        blockId = idInput.id.replace('block-id-', '');
                    } else {
                        // fallback: возьмём value
                        blockId = idInput.value || null;
                    }
                } else {
                    // fallback: ищем hidden input с pattern block-order-<id>
                    const orderInputs = item.querySelectorAll('input[id^="block-order-"]');
                    if (orderInputs.length) {
                        // попробуем извлечь id из первого найденного order input id
                        const idAttr = orderInputs[0].id; // block-order-123
                        if (idAttr && idAttr.startsWith('block-order-')) {
                            blockId = idAttr.replace('block-order-', '');
                        }
                    }
                }

                // если нашли blockId, обновляем соответствующий order input
                if (blockId) {
                    const orderInput = document.getElementById(`block-order-${blockId}`);
                    if (orderInput) {
                        const oldVal = orderInput.value;
                        orderInput.value = index;
                        console.log(`[WorkBlocksManager] block ${blockId}: ${oldVal} -> ${index}`);
                    } else {
                        // last resort: найдем любой input[name*="[order]"] внутри item
                        const anyOrder = item.querySelector('input[name*="[order]"]');
                        if (anyOrder) {
                            const oldVal2 = anyOrder.value;
                            anyOrder.value = index;
                            console.log(`[WorkBlocksManager] (fallback) block ${blockId} order set: ${oldVal2} -> ${index}`);
                        } else {
                            console.warn('[WorkBlocksManager] order input not found for block', blockId);
                        }
                    }

                    // обновляем заголовок номера блока (если есть #n)
                    this.updateBlockTitle(item, index + 1);
                } else {
                    console.warn('[WorkBlocksManager] Could not determine blockId for item index', index);
                }
            });
        }

        updateBlockTitle(item, newOrder) {
            const heading = item.querySelector('.accordion-heading');
            if (!heading) return;

            // заменяем #N внутри текста заголовка
            const textNodes = this.findTextNodes(heading);
            textNodes.forEach(node => {
                if (node.nodeType === 3 && node.textContent.trim()) {
                    node.textContent = node.textContent.replace(/#\d+/, `#${newOrder}`);
                }
            });
        }

        findTextNodes(element) {
            const textNodes = [];
            const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
            let n;
            while ((n = walker.nextNode())) textNodes.push(n);
            return textNodes;
        }

        saveBlockOrder() {
            const orderData = [];
            const items = Array.from(document.querySelectorAll('.accordion .accordion-item'));
            items.forEach(item => {
                // ожидаем наличие input с id block-id-<id> или input[name*="[id]"]
                const idInput = item.querySelector('input[id^="block-id-"], input[name*="[id]"]');
                let idVal = null;
                if (idInput) {
                    idVal = idInput.value;
                } else {
                    // fallback: возможно id в data-атрибуте
                    idVal = item.dataset.blockId || null;
                }
                if (idVal) orderData.push(idVal);
            });

            console.log('[WorkBlocksManager] Saving order to server:', orderData);

            // индикатор
            this.showLoadingIndicator();

            fetch('{{ route("platform.work.update-order", $work->id) }}', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': '{{ csrf_token() }}',
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: JSON.stringify({
                        block_order: orderData,
                        _method: 'PUT'
                    })
                })
                .then(res => res.json())
                .then(data => {
                    this.hideLoadingIndicator();
                    if (data && data.success) {
                        console.log('[WorkBlocksManager] order saved OK', data);
                        this.showToast('success', 'Block order updated successfully');
                    } else {
                        console.error('[WorkBlocksManager] server error when saving order', data);
                        this.showToast('error', 'Error updating block order');
                    }
                })
                .catch(err => {
                    this.hideLoadingIndicator();
                    console.error('[WorkBlocksManager] Fetch error saving order', err);
                    this.showToast('error', 'Network error saving block order: ' + (err.message || err));
                });
        }

        showLoadingIndicator() {
            let indicator = document.getElementById('block-order-loading');
            if (!indicator) {
                indicator = document.createElement('div');
                indicator.id = 'block-order-loading';
                indicator.innerText = 'Saving order...';
                indicator.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #0d6efd; color: white; padding: 8px 12px; border-radius: 6px; z-index: 10000;';
                document.body.appendChild(indicator);
            }
        }
        hideLoadingIndicator() {
            const indicator = document.getElementById('block-order-loading');
            if (indicator) indicator.remove();
        }

        showToast(type, message) {
            const event = new CustomEvent('orchid:toast', {
                detail: {
                    type: type,
                    message: message
                }
            });
            window.dispatchEvent(event);
        }
    }

    // Инициализация
    let workBlocksManager;
    document.addEventListener('DOMContentLoaded', () => {
        workBlocksManager = new WorkBlocksManager();
    });
</script>


<style>
    .accordion-heading {
        cursor: move !important;
        user-select: none;
    }

    .accordion-heading:hover {
        background-color: #f8f9fa;
    }

    .sortable-ghost {
        opacity: 0.4;
        background: #e3f2fd !important;
    }

    .sortable-chosen {
        background-color: #f8f9fa !important;
    }

    .sortable-drag {
        opacity: 0.8;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
</style>