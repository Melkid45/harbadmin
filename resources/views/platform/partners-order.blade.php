<script src="https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js"></script>
<script>
    (function() {
        let sortableInstance = null;
        let isInitialized = false;
        let initializationAttempts = 0;
        const MAX_ATTEMPTS = 5;

        function safeInit() {
            if (isInitialized) return;

            initializationAttempts++;
            if (initializationAttempts > MAX_ATTEMPTS) {
                console.log('❌ Maximum initialization attempts exceeded');
                return;
            }

            initSortable();
        }

        function findTable() {
            // Ищем таблицу разными способами
            const table = document.querySelector('table tbody');
            if (!table) {
                console.log('Table not found, attempt:', initializationAttempts);
                return null;
            }

            // Проверяем, есть ли строки с data-id
            const rowsWithId = table.querySelectorAll('tr[data-id]');
            if (rowsWithId.length > 0) {
                return table;
            }

            // Если data-id нет, пытаемся их добавить
            const rows = table.querySelectorAll('tr');
            let hasValidRows = false;

            rows.forEach((row) => {
                if (!row.getAttribute('data-id')) {
                    const button = row.querySelector('button[formaction*="toggleVisibility"]');
                    if (button) {
                        const formAction = button.getAttribute('formaction');
                        const urlParams = new URLSearchParams(formAction.split('?')[1]);
                        const workId = urlParams.get('id');
                        if (workId) {
                            row.setAttribute('data-id', workId);
                            hasValidRows = true;
                            console.log('Added data-id:', workId, 'to row');
                        }
                    }
                } else {
                    hasValidRows = true;
                }
            });

            return hasValidRows ? table : null;
        }

        function getCsrfToken() {
            const metaTag = document.querySelector('meta[name="csrf-token"]');
            if (metaTag) {
                return metaTag.getAttribute('content');
            }

            const tokenInput = document.querySelector('input[name="_token"]');
            if (tokenInput) {
                return tokenInput.value;
            }

            console.error('CSRF token not found');
            return null;
        }

        function initSortable() {
            if (isInitialized) return;

            const table = findTable();
            if (!table) {
                console.log('Table not ready, retrying...');
                setTimeout(safeInit, 500);
                return;
            }

            // Проверяем, достаточно ли строк для сортировки
            const rows = table.querySelectorAll('tr[data-id]');
            if (rows.length < 2) {
                console.log('Not enough rows for sorting');
                isInitialized = true;
                return;
            }

            try {
                if (sortableInstance) {
                    sortableInstance.destroy();
                    sortableInstance = null;
                }

                sortableInstance = new Sortable(table, {
                    handle: '.drag-handle',
                    animation: 150,
                    ghostClass: 'sortable-ghost',
                    chosenClass: 'sortable-chosen',
                    dragClass: 'sortable-drag',

                    onStart: function(evt) {
                        console.log('Drag started');
                    },

                    onEnd: function(evt) {
                        console.log('Drag ended');

                        const rows = table.querySelectorAll('tr[data-id]');
                        const order = [];

                        rows.forEach((row) => {
                            const id = row.getAttribute('data-id');
                            if (id) {
                                order.push(id);
                            }
                        });

                        console.log('New order:', order);

                        if (order.length === 0) {
                            console.error('No valid IDs found in rows');
                            showNotification('Error: No valid IDs found', 'error');
                            return;
                        }

                        const csrfToken = getCsrfToken();
                        if (!csrfToken) {
                            console.error('CSRF token is missing');
                            showNotification('Error: CSRF token missing', 'error');
                            return;
                        }

                        // Отправка нового порядка на сервер
                        fetch('/admin/partners/update-order', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'X-CSRF-TOKEN': csrfToken,
                                'X-Requested-With': 'XMLHttpRequest'
                            },
                            body: JSON.stringify({ order: order })
                        })
                            .then(async response => {
                                // Проверяем Content-Type заголовок
                                const contentType = response.headers.get('content-type');

                                if (!response.ok) {
                                    // Если ответ не OK, пробуем прочитать как текст
                                    const errorText = await response.text();
                                    throw new Error(`HTTP error! status: ${response.status}, response: ${errorText}`);
                                }

                                if (contentType && contentType.includes('application/json')) {
                                    return response.json();
                                } else {
                                    // Если ответ не JSON, читаем как текст
                                    const text = await response.text();
                                    console.warn('Server returned non-JSON response:', text);
                                    throw new Error('Server returned non-JSON response');
                                }
                            })
                            .then(data => {
                                if (data && data.success) {
                                    console.log('Order updated successfully');
                                    showNotification('Order updated successfully', 'success');
                                } else {
                                    console.error('Server returned error:', data);
                                    showNotification('Error updating order: ' + (data?.message || 'Unknown error'), 'error');
                                }
                            })
                            .catch(error => {
                                console.error('Error updating order:', error);

                                // Более информативное сообщение об ошибке
                                let errorMessage = 'Error updating order: ';
                                if (error.message.includes('Unexpected token')) {
                                    errorMessage += 'Server returned HTML instead of JSON. Check the endpoint URL.';
                                } else {
                                    errorMessage += error.message;
                                }

                                showNotification(errorMessage, 'error');
                            });
                    }
                });

                isInitialized = true;
                initializationAttempts = 0;
                console.log('✅ Sortable initialized successfully with', rows.length, 'rows');

            } catch (error) {
                console.error('❌ Error initializing Sortable:', error);
                isInitialized = false;
                sortableInstance = null;
            }
        }

        function showNotification(message, type = 'info') {
            // Удаляем существующие уведомления
            const existingNotifications = document.querySelectorAll('.sortable-notification');
            existingNotifications.forEach(notification => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            });

            const notification = document.createElement('div');
            notification.className = 'sortable-notification';
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
                color: ${type === 'success' ? '#155724' : '#721c24'};
                border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
                border-radius: 5px;
                z-index: 10000;
                font-family: Arial, sans-serif;
                font-size: 14px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                max-width: 400px;
                word-wrap: break-word;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);

            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 5000);
        }

        // Добавляем CSS для улучшения внешнего вида
        if (!document.getElementById('sortable-table-styles')) {
            const style = document.createElement('style');
            style.id = 'sortable-table-styles';
            style.textContent = `
                .sortable-ghost {
                    opacity: 0.4;
                    background-color: #f8f9fa;
                }
                .sortable-chosen {
                    background-color: #e9ecef;
                }
                .drag-handle {
                    cursor: grab;
                }
                .drag-handle:hover {
                    color: #007bff;
                }
                tr {
                    user-select: none;
                    transition: background-color 0.2s ease;
                }
            `;
            document.head.appendChild(style);
        }

        // Запускаем инициализацию
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                setTimeout(safeInit, 100);
            });
        } else {
            setTimeout(safeInit, 100);
        }

        // Дополнительная инициализация при изменении контента
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    const addedNodes = Array.from(mutation.addedNodes);
                    const hasTable = addedNodes.some(node =>
                        node.nodeType === 1 &&
                        (node.tagName === 'TABLE' || node.querySelector('table'))
                    );

                    if (hasTable && !isInitialized) {
                        console.log('Table content changed, reinitializing...');
                        setTimeout(safeInit, 300);
                    }
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

    })();
</script>

<style>
    .sortable-ghost {
        opacity: 0.4;
        background-color: #f8f9fa;
    }

    .sortable-chosen {
        background-color: #e9ecef;
    }

    .drag-handle:hover {
        color: #007bff;
    }

    tr {
        user-select: none;
    }
</style>