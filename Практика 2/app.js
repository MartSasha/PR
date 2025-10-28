       // Класс узла связного списка
        class ListNode {
            constructor(value) {
                this.value = value;
                this.next = null;
            }
        }

        // Класс связного списка
        class LinkedList {
            constructor() {
                this.head = null;
                this.tail = null;
                this.size = 0;
            }

            // Добавление в начало
            addToHead(value) {
                const newNode = new ListNode(value);
                
                if (!this.head) {
                    this.head = newNode;
                    this.tail = newNode;
                } else {
                    newNode.next = this.head;
                    this.head = newNode;
                }
                
                this.size++;
                return newNode;
            }

            // Добавление в конец
            addToTail(value) {
                const newNode = new ListNode(value);
                
                if (!this.head) {
                    this.head = newNode;
                    this.tail = newNode;
                } else {
                    this.tail.next = newNode;
                    this.tail = newNode;
                }
                
                this.size++;
                return newNode;
            }

            // Удаление из начала
            removeFromHead() {
                if (!this.head) return null;
                
                const removedNode = this.head;
                
                if (this.head === this.tail) {
                    this.head = null;
                    this.tail = null;
                } else {
                    this.head = this.head.next;
                }
                
                this.size--;
                return removedNode.value;
            }

            // Удаление из конца
            removeFromTail() {
                if (!this.head) return null;
                
                let removedNode;
                
                if (this.head === this.tail) {
                    removedNode = this.head;
                    this.head = null;
                    this.tail = null;
                } else {
                    let current = this.head;
                    while (current.next !== this.tail) {
                        current = current.next;
                    }
                    
                    removedNode = this.tail;
                    this.tail = current;
                    this.tail.next = null;
                }
                
                this.size--;
                return removedNode.value;
            }

            // Поиск значения
            search(value) {
                let current = this.head;
                let index = 0;
                
                while (current) {
                    if (current.value === value) {
                        return index;
                    }
                    current = current.next;
                    index++;
                }
                
                return -1;
            }

            // Очистка списка
            clear() {
                this.head = null;
                this.tail = null;
                this.size = 0;
            }

            // Получение всех значений
            getValues() {
                const values = [];
                let current = this.head;
                
                while (current) {
                    values.push(current.value);
                    current = current.next;
                }
                
                return values;
            }
        }

        // Создание экземпляра списка
        const linkedList = new LinkedList();

        // Элементы DOM
        const valueInput = document.getElementById('valueInput');
        const addToHeadBtn = document.getElementById('addToHead');
        const addToTailBtn = document.getElementById('addToTail');
        const removeFromHeadBtn = document.getElementById('removeFromHead');
        const removeFromTailBtn = document.getElementById('removeFromTail');
        const searchValueBtn = document.getElementById('searchValue');
        const clearListBtn = document.getElementById('clearList');
        const listDisplay = document.getElementById('listDisplay');
        const status = document.getElementById('status');

        // Функция для отображения списка
        function renderList() {
            listDisplay.innerHTML = '';
            
            if (linkedList.size === 0) {
                listDisplay.innerHTML = '<div class="null-node">NULL</div>';
                status.textContent = 'Список пуст';
                return;
            }
            
            let current = linkedList.head;
            
            while (current) {
                const nodeElement = document.createElement('div');
                nodeElement.className = 'node';
                
                const valueElement = document.createElement('div');
                valueElement.className = 'value';
                valueElement.textContent = current.value;
                
                nodeElement.appendChild(valueElement);
                
                if (current.next) {
                    const pointerElement = document.createElement('div');
                    pointerElement.className = 'pointer';
                    nodeElement.appendChild(pointerElement);
                }
                
                listDisplay.appendChild(nodeElement);
                current = current.next;
            }
            
            const nullElement = document.createElement('div');
            nullElement.className = 'null-node';
            nullElement.textContent = 'NULL';
            listDisplay.appendChild(nullElement);
            
            status.textContent = `Размер списка: ${linkedList.size}`;
        }

        // Обработчики событий
        addToHeadBtn.addEventListener('click', () => {
            const value = valueInput.value.trim();
            if (value) {
                linkedList.addToHead(value);
                renderList();
                valueInput.value = '';
                status.textContent = `Добавлено "${value}" в начало списка`;
            } else {
                status.textContent = 'Введите значение для добавления';
            }
        });

        addToTailBtn.addEventListener('click', () => {
            const value = valueInput.value.trim();
            if (value) {
                linkedList.addToTail(value);
                renderList();
                valueInput.value = '';
                status.textContent = `Добавлено "${value}" в конец списка`;
            } else {
                status.textContent = 'Введите значение для добавления';
            }
        });

        removeFromHeadBtn.addEventListener('click', () => {
            if (linkedList.size === 0) {
                status.textContent = 'Список пуст, нечего удалять';
                return;
            }
            
            const removedValue = linkedList.removeFromHead();
            renderList();
            status.textContent = `Удалено "${removedValue}" из начала списка`;
        });

        removeFromTailBtn.addEventListener('click', () => {
            if (linkedList.size === 0) {
                status.textContent = 'Список пуст, нечего удалять';
                return;
            }
            
            const removedValue = linkedList.removeFromTail();
            renderList();
            status.textContent = `Удалено "${removedValue}" из конца списка`;
        });

        searchValueBtn.addEventListener('click', () => {
            const value = valueInput.value.trim();
            if (value) {
                const index = linkedList.search(value);
                if (index !== -1) {
                    status.textContent = `Значение "${value}" найдено на позиции ${index}`;
                } else {
                    status.textContent = `Значение "${value}" не найдено в списке`;
                }
            } else {
                status.textContent = 'Введите значение для поиска';
            }
        });

        clearListBtn.addEventListener('click', () => {
            linkedList.clear();
            renderList();
            status.textContent = 'Список очищен';
        });

        // Инициализация отображения
        renderList();