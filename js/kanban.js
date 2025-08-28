// Kanban Board Management
class KanbanManager {
    constructor() {
        this.currentView = 'kanban';
        this.boards = [];
        this.currentBoard = null;
        this.draggedTask = null;
        this.init();
    }

    init() {
        this.initializeBoard();
        this.bindEvents();
        this.loadSampleBoard();
    }

    initializeBoard() {
        this.boardContainer = document.getElementById('board-container');
        this.createBoardBtn = document.getElementById('create-board-btn');
        this.boardTemplatesBtn = document.getElementById('board-templates-btn');
    }

    bindEvents() {
        if (this.createBoardBtn) {
            this.createBoardBtn.addEventListener('click', () => {
                this.showCreateBoardModal();
            });
        }

        if (this.boardTemplatesBtn) {
            this.boardTemplatesBtn.addEventListener('click', () => {
                this.showTemplatesModal();
            });
        }
    }

    loadSampleBoard() {
        const sampleBoard = {
            id: 1,
            name: 'Website Redesign Project',
            description: 'Complete overhaul of company website',
            columns: [
                {
                    id: 'todo',
                    title: 'To Do',
                    color: '#64748b',
                    tasks: [
                        {
                            id: 1,
                            title: 'Design homepage mockup',
                            description: 'Create wireframes and high-fidelity mockups for the new homepage',
                            priority: 'high',
                            assignees: [
                                {
                                    id: 'sarah',
                                    name: 'Sarah Wilson',
                                    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
                                }
                            ],
                            labels: ['design', 'frontend'],
                            dueDate: '2024-02-28',
                            attachments: 2,
                            comments: 3,
                            checklist: {
                                completed: 2,
                                total: 4
                            }
                        },
                        {
                            id: 5,
                            title: 'User research and testing',
                            description: 'Conduct user interviews and usability testing sessions',
                            priority: 'medium',
                            assignees: [
                                {
                                    id: 'sarah',
                                    name: 'Sarah Wilson',
                                    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
                                },
                                {
                                    id: 'alex',
                                    name: 'Alex Chen',
                                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face'
                                }
                            ],
                            labels: ['research', 'ux'],
                            dueDate: '2024-03-10',
                            attachments: 0,
                            comments: 1
                        }
                    ]
                },
                {
                    id: 'in-progress',
                    title: 'In Progress',
                    color: '#f59e0b',
                    tasks: [
                        {
                            id: 2,
                            title: 'Implement responsive navigation',
                            description: 'Build mobile-friendly navigation component with smooth animations',
                            priority: 'medium',
                            assignees: [
                                {
                                    id: 'mike',
                                    name: 'Mike Johnson',
                                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
                                }
                            ],
                            labels: ['frontend', 'development'],
                            dueDate: '2024-03-05',
                            attachments: 1,
                            comments: 5,
                            progress: 60,
                            timeTracking: {
                                active: true,
                                elapsed: '4h 30m'
                            }
                        },
                        {
                            id: 6,
                            title: 'Database optimization',
                            description: 'Optimize database queries and implement caching',
                            priority: 'high',
                            assignees: [
                                {
                                    id: 'john',
                                    name: 'John Doe',
                                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
                                }
                            ],
                            labels: ['backend', 'performance'],
                            dueDate: '2024-02-29',
                            attachments: 3,
                            comments: 2,
                            progress: 25
                        }
                    ]
                },
                {
                    id: 'review',
                    title: 'Review',
                    color: '#8b5cf6',
                    tasks: [
                        {
                            id: 3,
                            title: 'Set up CI/CD pipeline',
                            description: 'Configure automated testing and deployment with GitHub Actions',
                            priority: 'high',
                            assignees: [
                                {
                                    id: 'john',
                                    name: 'John Doe',
                                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
                                }
                            ],
                            labels: ['devops', 'infrastructure'],
                            dueDate: '2024-02-25',
                            attachments: 4,
                            comments: 8,
                            progress: 90
                        }
                    ]
                },
                {
                    id: 'done',
                    title: 'Done',
                    color: '#10b981',
                    tasks: [
                        {
                            id: 4,
                            title: 'Content migration',
                            description: 'Migrate existing content to new CMS and update metadata',
                            priority: 'low',
                            assignees: [
                                {
                                    id: 'sarah',
                                    name: 'Sarah Wilson',
                                    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
                                }
                            ],
                            labels: ['content', 'migration'],
                            dueDate: '2024-02-20',
                            attachments: 1,
                            comments: 2,
                            progress: 100,
                            completedDate: '2024-02-18'
                        },
                        {
                            id: 7,
                            title: 'Logo and branding assets',
                            description: 'Create new logo variations and brand guidelines',
                            priority: 'medium',
                            assignees: [
                                {
                                    id: 'sarah',
                                    name: 'Sarah Wilson',
                                    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
                                }
                            ],
                            labels: ['design', 'branding'],
                            dueDate: '2024-02-15',
                            attachments: 8,
                            comments: 4,
                            progress: 100,
                            completedDate: '2024-02-14'
                        }
                    ]
                }
            ]
        };

        this.currentBoard = sampleBoard;
        this.renderBoard();
    }

    renderBoard() {
        if (!this.currentBoard) return;

        const boardHTML = `
            <div class="kanban-board" id="kanban-board">
                ${this.currentBoard.columns.map(column => this.renderColumn(column)).join('')}
            </div>
        `;

        this.boardContainer.innerHTML = boardHTML;
        this.initializeDragAndDrop();
        this.bindTaskEvents();

        // Initialize icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    renderColumn(column) {
        return `
            <div class="board-column" data-column-id="${column.id}">
                <div class="column-header">
                    <div class="column-title">
                        <span>${column.title}</span>
                        <span class="column-count">${column.tasks.length}</span>
                    </div>
                    <button class="column-menu">
                        <i data-lucide="more-horizontal"></i>
                    </button>
                </div>
                <div class="task-cards" data-column-id="${column.id}">
                    ${column.tasks.map(task => this.renderTaskCard(task)).join('')}
                </div>
                <button class="add-task-btn" data-column-id="${column.id}">
                    <i data-lucide="plus"></i>
                    <span>Add a task</span>
                </button>
            </div>
        `;
    }

    renderTaskCard(task) {
        const priorityClass = `priority-${task.priority}`;
        const assigneesHTML = this.renderAssignees(task.assignees);
        const labelsHTML = this.renderLabels(task.labels);
        const progressHTML = task.progress !== undefined ? this.renderProgress(task.progress) : '';
        const timeTrackingHTML = task.timeTracking ? this.renderTimeTracking(task.timeTracking) : '';
        const dueDateClass = this.getDueDateClass(task.dueDate);

        return `
            <div class="task-card ${priorityClass}" data-task-id="${task.id}" draggable="true">
                <div class="task-card-header">
                    <div class="task-labels">
                        ${labelsHTML}
                    </div>
                    <button class="task-card-menu">
                        <i data-lucide="more-horizontal"></i>
                    </button>
                </div>
                
                <div class="task-title">${task.title}</div>
                
                ${task.description ? `<div class="task-description">${task.description}</div>` : ''}
                
                ${progressHTML}
                ${timeTrackingHTML}
                
                <div class="task-card-footer">
                    <div class="task-meta">
                        ${task.dueDate ? `
                            <div class="task-due-date ${dueDateClass}">
                                <i data-lucide="calendar"></i>
                                <span>${this.formatDate(task.dueDate)}</span>
                            </div>
                        ` : ''}
                        
                        ${task.attachments > 0 ? `
                            <div class="task-attachments">
                                <i data-lucide="paperclip"></i>
                                <span>${task.attachments}</span>
                            </div>
                        ` : ''}
                        
                        ${task.comments > 0 ? `
                            <div class="task-comments">
                                <i data-lucide="message-circle"></i>
                                <span>${task.comments}</span>
                            </div>
                        ` : ''}
                        
                        ${task.checklist ? `
                            <div class="task-checklist-summary">
                                <i data-lucide="check-square"></i>
                                <span>${task.checklist.completed}/${task.checklist.total}</span>
                            </div>
                        ` : ''}
                    </div>
                    
                    <div class="task-assignees">
                        ${assigneesHTML}
                    </div>
                </div>
            </div>
        `;
    }

    renderAssignees(assignees) {
        if (!assignees || assignees.length === 0) return '';
        
        const maxVisible = 3;
        const visibleAssignees = assignees.slice(0, maxVisible);
        const remainingCount = assignees.length - maxVisible;

        let html = visibleAssignees.map(assignee => `
            <div class="task-assignee" title="${assignee.name}">
                <img src="${assignee.avatar}" alt="${assignee.name}">
            </div>
        `).join('');

        if (remainingCount > 0) {
            html += `<div class="task-assignee-more">+${remainingCount}</div>`;
        }

        return html;
    }

    renderLabels(labels) {
        if (!labels || labels.length === 0) return '';
        
        return labels.map(label => `
            <span class="task-label ${label}">${label}</span>
        `).join('');
    }

    renderProgress(progress) {
        return `
            <div class="task-progress">
                <div class="task-progress-bar">
                    <div class="task-progress-fill" style="width: ${progress}%"></div>
                </div>
                <div class="task-progress-text">
                    <span>Progress</span>
                    <span>${progress}%</span>
                </div>
            </div>
        `;
    }

    renderTimeTracking(timeTracking) {
        const activeClass = timeTracking.active ? 'active' : '';
        return `
            <div class="task-time">
                <i data-lucide="clock"></i>
                <span class="time-tracker ${activeClass}">${timeTracking.elapsed}</span>
            </div>
        `;
    }

    getDueDateClass(dueDate) {
        if (!dueDate) return '';
        
        const today = new Date();
        const due = new Date(dueDate);
        const diffTime = due - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) return 'overdue';
        if (diffDays <= 2) return 'due-soon';
        return '';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const today = new Date();
        const diffTime = date - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Tomorrow';
        if (diffDays === -1) return 'Yesterday';
        if (diffDays < -1) return `${Math.abs(diffDays)} days ago`;
        if (diffDays <= 7) return `${diffDays} days`;

        return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric' 
        });
    }

    initializeDragAndDrop() {
        const taskCards = document.querySelectorAll('.task-card');
        const taskContainers = document.querySelectorAll('.task-cards');

        // Initialize Sortable for each column
        taskContainers.forEach(container => {
            new Sortable(container, {
                group: 'kanban',
                animation: 150,
                ghostClass: 'ghost',
                chosenClass: 'dragging',
                dragClass: 'dragging',
                onStart: (evt) => {
                    this.draggedTask = evt.item;
                    evt.item.classList.add('dragging');
                },
                onEnd: (evt) => {
                    evt.item.classList.remove('dragging');
                    this.handleTaskMove(evt);
                },
                onAdd: (evt) => {
                    this.updateColumnCounts();
                },
                onRemove: (evt) => {
                    this.updateColumnCounts();
                }
            });
        });
    }

    handleTaskMove(evt) {
        const taskId = parseInt(evt.item.dataset.taskId);
        const newColumnId = evt.to.dataset.columnId;
        const oldColumnId = evt.from.dataset.columnId;

        if (newColumnId !== oldColumnId) {
            // Update task status in data
            this.moveTask(taskId, oldColumnId, newColumnId);
            
            // Show success toast
            window.app.showToast(`Task moved to ${this.getColumnTitle(newColumnId)}`, 'success');
            
            // Update column counts
            this.updateColumnCounts();
        }
    }

    moveTask(taskId, fromColumnId, toColumnId) {
        // Find and remove task from old column
        const fromColumn = this.currentBoard.columns.find(col => col.id === fromColumnId);
        const taskIndex = fromColumn.tasks.findIndex(task => task.id === taskId);
        const task = fromColumn.tasks.splice(taskIndex, 1)[0];

        // Add task to new column
        const toColumn = this.currentBoard.columns.find(col => col.id === toColumnId);
        toColumn.tasks.push(task);

        // Update task status if moving to done
        if (toColumnId === 'done' && !task.completedDate) {
            task.completedDate = new Date().toISOString().split('T')[0];
            task.progress = 100;
        }
    }

    getColumnTitle(columnId) {
        const column = this.currentBoard.columns.find(col => col.id === columnId);
        return column ? column.title : columnId;
    }

    updateColumnCounts() {
        this.currentBoard.columns.forEach(column => {
            const columnElement = document.querySelector(`[data-column-id="${column.id}"]`);
            const countElement = columnElement.querySelector('.column-count');
            const taskCount = columnElement.querySelectorAll('.task-card').length;
            countElement.textContent = taskCount;
            
            // Update data
            column.tasks = Array.from(columnElement.querySelectorAll('.task-card')).map(card => {
                const taskId = parseInt(card.dataset.taskId);
                return this.findTaskById(taskId);
            }).filter(task => task);
        });
    }

    findTaskById(taskId) {
        for (const column of this.currentBoard.columns) {
            const task = column.tasks.find(t => t.id === taskId);
            if (task) return task;
        }
        return null;
    }

    bindTaskEvents() {
        // Task card clicks
        document.querySelectorAll('.task-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.task-card-menu')) {
                    const taskId = parseInt(card.dataset.taskId);
                    this.showTaskModal(taskId);
                }
            });
        });

        // Add task buttons
        document.querySelectorAll('.add-task-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const columnId = btn.dataset.columnId;
                this.showAddTaskModal(columnId);
            });
        });

        // Task menu buttons
        document.querySelectorAll('.task-card-menu').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const taskId = parseInt(btn.closest('.task-card').dataset.taskId);
                this.showTaskMenu(btn, taskId);
            });
        });

        // Column menu buttons
        document.querySelectorAll('.column-menu').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const columnId = btn.closest('.board-column').dataset.columnId;
                this.showColumnMenu(btn, columnId);
            });
        });
    }

    showTaskModal(taskId) {
        const task = this.findTaskById(taskId);
        if (!task) return;

        // This would open a detailed task modal
        window.app.showToast(`Opening task: ${task.title}`, 'info');
    }

    showAddTaskModal(columnId) {
        // This would open a task creation modal
        window.app.showToast(`Adding new task to ${this.getColumnTitle(columnId)}`, 'info');
    }

    showTaskMenu(button, taskId) {
        // This would show a context menu for the task
        console.log('Task menu for task:', taskId);
    }

    showColumnMenu(button, columnId) {
        // This would show a context menu for the column
        console.log('Column menu for column:', columnId);
    }

    switchView(view) {
        this.currentView = view;
        
        switch (view) {
            case 'kanban':
                this.showKanbanView();
                break;
            case 'list':
                this.showListView();
                break;
            case 'calendar':
                this.showCalendarView();
                break;
            case 'gantt':
                this.showGanttView();
                break;
        }
    }

    showKanbanView() {
        this.renderBoard();
    }

    showListView() {
        const allTasks = this.getAllTasks();
        const listHTML = `
            <div class="list-view">
                <div class="list-header">
                    <div>Task</div>
                    <div>Assignee</div>
                    <div>Status</div>
                    <div>Priority</div>
                    <div>Due Date</div>
                </div>
                ${allTasks.map(task => this.renderListItem(task)).join('')}
            </div>
        `;
        this.boardContainer.innerHTML = listHTML;
    }

    renderListItem(task) {
        const assignee = task.assignees && task.assignees[0];
        const status = this.getTaskStatus(task);
        
        return `
            <div class="list-item" data-task-id="${task.id}">
                <div class="list-task-info">
                    <div class="task-title">${task.title}</div>
                    <div class="task-labels">
                        ${this.renderLabels(task.labels)}
                    </div>
                </div>
                <div class="list-assignee">
                    ${assignee ? `
                        <div class="task-assignee">
                            <img src="${assignee.avatar}" alt="${assignee.name}">
                        </div>
                        <span>${assignee.name}</span>
                    ` : '-'}
                </div>
                <div class="list-status">
                    <span class="status-badge ${status.toLowerCase()}">${status}</span>
                </div>
                <div class="list-priority">
                    <span class="task-priority ${task.priority}">${task.priority}</span>
                </div>
                <div class="list-due-date ${this.getDueDateClass(task.dueDate)}">
                    ${task.dueDate ? this.formatDate(task.dueDate) : '-'}
                </div>
            </div>
        `;
    }

    getAllTasks() {
        const allTasks = [];
        this.currentBoard.columns.forEach(column => {
            allTasks.push(...column.tasks);
        });
        return allTasks;
    }

    getTaskStatus(task) {
        for (const column of this.currentBoard.columns) {
            if (column.tasks.includes(task)) {
                return column.title;
            }
        }
        return 'Unknown';
    }

    showCalendarView() {
        window.app.showToast('Calendar view coming soon!', 'info');
    }

    showGanttView() {
        window.app.showToast('Gantt chart view coming soon!', 'info');
    }

    showCreateBoardModal() {
        window.app.showToast('Board creation modal would open here', 'info');
    }

    showTemplatesModal() {
        window.app.showToast('Board templates modal would open here', 'info');
    }

    refresh() {
        if (this.currentView === 'kanban') {
            this.renderBoard();
        } else {
            this.switchView(this.currentView);
        }
    }
}

// Initialize Kanban Manager
document.addEventListener('DOMContentLoaded', () => {
    window.kanbanManager = new KanbanManager();
});
