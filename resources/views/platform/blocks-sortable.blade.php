<script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js"></script>
<script>
    (function() {
        let sortableInstance = null;
        let isInitialized = false;
        let initializationAttempts = 0;
        const MAX_ATTEMPTS = 3;

        function safeInit() {
            if (isInitialized) return;

            initializationAttempts++;
            if (initializationAttempts > MAX_ATTEMPTS) {
                console.log('❌ Превышено максимальное количество попыток');
                return;
            }

            initSortable();
        }

        function findContentBlocks() {
            const form = document.getElementById('post-form');
            if (!form) return [];

            const blocks = Array.from(form.querySelectorAll('fieldset')).filter(fieldset => {
                return fieldset.querySelector('input[name*="blocks["]');
            });

            return blocks;
        }

        function initSortable() {
            if (isInitialized) return;

            const contentBlocks = findContentBlocks();

            if (contentBlocks.length === 0) {
                setTimeout(safeInit, 1000);
                return;
            }

            if (sortableInstance) {
                sortableInstance.destroy();
                sortableInstance = null;
            }

            let container = document.getElementById('blocks-container');
            if (container) container.remove();

            container = document.createElement('div');
            container.id = 'blocks-container';

            const form = document.getElementById('post-form');
            if (!form) return;

            form.appendChild(container);

            const header = document.createElement('div');
            header.className = 'blocks-header bg-white p-3 mb-3 rounded';
            header.innerHTML = `
                <h5 class="mb-0">
                    Blocks (${contentBlocks.length})
                </h5>
            `;
            container.appendChild(header);

            // Перемещаем блоки в контейнер
            contentBlocks.forEach((block, index) => {
                if (block.parentNode) {
                    block.parentNode.removeChild(block);
                }

                container.appendChild(block);
                block.classList.add('work-block', 'sortable-block');

                if (!block.querySelector('.drag-handle')) {
                    const firstDiv = block.querySelector('.bg-white.rounded.shadow-sm, .card, div:first-child');
                    if (firstDiv) {
                        const dragHandle = document.createElement('div');
                        dragHandle.className = 'drag-handle bg-light p-3 border-bottom cursor-grab';
                        dragHandle.innerHTML = `
                            <div class="d-flex justify-content-between align-items-center rounded">
                                <h6 class="mb-0">
                                    Block ${index + 1}
                                </h6>
                                <span class="badge bg-black">drag</span>
                            </div>
                        `;
                        firstDiv.insertBefore(dragHandle, firstDiv.firstChild);
                    }
                }
            });

            try {
                sortableInstance = new Sortable(container, {
                    handle: '.drag-handle',
                    animation: 250,
                    ghostClass: 'sortable-ghost',
                    onEnd: function(evt) {
                        updateBlockOrders();
                    }
                });

                isInitialized = true;
                initializationAttempts = 0;

            } catch (error) {
                console.error('❌ Ошибка Sortable:', error);
                isInitialized = false;
                sortableInstance = null;
            }
        }

        function updateBlockOrders() {
            const blocks = document.querySelectorAll('#blocks-container .work-block');
            blocks.forEach((block, index) => {
                const orderInput = block.querySelector('input[name*="[order]"]');
                if (orderInput) {
                    orderInput.value = index;
                }
            });
            saveBlockOrder();
        }

        function saveBlockOrder() {
            const blocks = document.querySelectorAll('#blocks-container .work-block');
            const blockOrder = [];

            blocks.forEach((block) => {
                const idInput = block.querySelector('input[name*="[id]"]');
                if (idInput && idInput.value) {
                    blockOrder.push(idInput.value);
                }
            });

            if (blockOrder.length === 0) return;

            const workId = window.location.pathname.split('/').pop();
            const url = `/admin/work/${workId}/update-order`;
            const token = document.querySelector('meta[name="csrf-token"]')?.content;

            if (token) {
                fetch(url, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRF-TOKEN': token,
                    },
                    body: JSON.stringify({ block_order: blockOrder })
                });
            }
        }

        // Добавляем CSS
        if (!document.getElementById('sortable-styles')) {
            const style = document.createElement('style');
            style.id = 'sortable-styles';
            style.textContent = `
                .drag-handle {
                    cursor: grab;
                    user-select: none;
                }
                .drag-handle:active {
                    cursor: grabbing;
                }
                .sortable-ghost {
                    opacity: 0.4;
                    background: #c8ebfb;
                }
                .blocks-container {
                    margin: 20px 0;
                }
            `;
            document.head.appendChild(style);
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                setTimeout(safeInit, 1000);
            });
        } else {
            setTimeout(safeInit, 1000);
        }

    })();
</script>