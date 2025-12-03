<script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js"></script>
<script>
    (function() {
        let sortableInstance = null;
        let isInitialized = false;

        function safeInit() {
            if (isInitialized) return;
            initSortable();
        }

        function findTable() {
            const table = document.querySelector('table tbody');
            if (!table) {
                console.log('Table not found');
                return null;
            }

            // Добавляем data-id к строкам на основе текста ссылок
            const rows = table.querySelectorAll('tr');
            let hasValidRows = false;

            rows.forEach((row) => {
                if (!row.getAttribute('data-id')) {
                    const link = row.querySelector('a');
                    if (link) {
                        const title = link.textContent.trim();
                        if (title) {
                            row.setAttribute('data-id', title);
                            hasValidRows = true;
                            console.log('Added data-id:', title);
                        }
                    }
                } else {
                    hasValidRows = true;
                }
            });

            return hasValidRows ? table : null;
        }

        function getCsrfToken() {
            // Способ 1: из meta тега
            let token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');

            // Способ 2: из input
            if (!token) {
                token = document.querySelector('input[name="_token"]')?.value;
            }

            // Способ 3: из global переменной Laravel
            if (!token && window.Laravel) {
                token = window.Laravel.csrfToken;
            }

            console.log('CSRF Token found:', !!token);
            return token;
        }

        function initSortable() {
            if (isInitialized) return;

            const table = findTable();
            if (!table) {
                console.log('Table not ready, retrying...');
                setTimeout(safeInit, 500);
                return;
            }

            const rows = table.querySelectorAll('tr[data-id]');
            if (rows.length < 2) {
                console.log('Not enough rows for sorting');
                isInitialized = true;
                return;
            }

            try {
                if (sortableInstance) {
                    sortableInstance.destroy();
                }

                sortableInstance = new Sortable(table, {
                    handle: '.drag-handle',
                    animation: 150,
                    ghostClass: 'sortable-ghost',
                    chosenClass: 'sortable-chosen',
                    dragClass: 'sortable-drag',

                    onEnd: function(evt) {
                        const rows = table.querySelectorAll('tr[data-id]');
                        const order = [];

                        rows.forEach((row) => {
                            const id = row.getAttribute('data-id');
                            if (id) order.push(id);
                        });

                        console.log('New order to send:', order);

                        const csrfToken = getCsrfToken();
                        if (!csrfToken) {
                            showNotification('Error: CSRF token missing', 'error');
                            console.error('CSRF token not found. Available meta tags:');
                            document.querySelectorAll('meta').forEach(meta => {
                                console.log(meta.getAttribute('name'), meta.getAttribute('content'));
                            });
                            return;
                        }

                        // Используем JSON с правильными заголовками
                        fetch('/admin/services/update-order', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'X-CSRF-TOKEN': csrfToken,
                                'X-Requested-With': 'XMLHttpRequest'
                            },
                            body: JSON.stringify({ order: order })
                        })
                            .then(response => {
                                if (!response.ok) {
                                    throw new Error('HTTP error ' + response.status);
                                }
                                return response.json();
                            })
                            .then(data => {
                                if (data.success) {
                                    showNotification('Order updated successfully', 'success');
                                } else {
                                    showNotification('Error: ' + (data.message || 'Unknown error'), 'error');
                                }
                            })
                            .catch(error => {
                                console.error('Fetch error:', error);
                                showNotification('Error updating order: ' + error.message, 'error');
                            });
                    }
                });

                isInitialized = true;
                console.log('Sortable initialized successfully');

            } catch (error) {
                console.error('Error initializing Sortable:', error);
            }
        }

        function showNotification(message, type = 'info') {
            const existing = document.querySelectorAll('.sortable-notification');
            existing.forEach(n => n.remove());

            const notification = document.createElement('div');
            notification.className = 'sortable-notification';
            notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
            color: ${type === 'success' ? '#155724' : '#721c24'};
            border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
            border-radius: 5px;
            z-index: 10000;
            font-size: 14px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        `;
            notification.textContent = message;
            document.body.appendChild(notification);

            setTimeout(() => notification.remove(), 3000);
        }

        // Стили
        if (!document.getElementById('sortable-styles')) {
            const style = document.createElement('style');
            style.id = 'sortable-styles';
            style.textContent = `
            .sortable-ghost {
                opacity: 0.4;
                background: #f8f9fa;
            }
            .sortable-chosen {
                background: #e9ecef;
            }
            .drag-handle {
                cursor: grab;
            }
            .drag-handle:hover {
                color: #007bff;
            }
        `;
            document.head.appendChild(style);
        }

        // Запуск
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', safeInit);
        } else {
            safeInit();
        }

        // Добавляем CSRF токен вручную если не найден
        setTimeout(() => {
            if (!getCsrfToken()) {
                console.warn('CSRF token not found, adding manually');
                const tokenInput = document.createElement('input');
                tokenInput.type = 'hidden';
                tokenInput.name = '_token';
                tokenInput.value = 'YOUR_CSRF_TOKEN_HERE'; // Замени на реальный токен
                document.body.appendChild(tokenInput);
            }
        }, 1000);

    })();
</script>