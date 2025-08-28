// Dashboard Management
class DashboardManager {
    constructor() {
        this.charts = {};
        this.init();
    }

    init() {
        this.initializeElements();
        this.loadDashboardData();
        this.initializeCharts();
    }

    initializeElements() {
        this.activityFeed = document.getElementById('activity-feed');
        this.myTasks = document.getElementById('my-tasks');
        this.deadlineList = document.getElementById('deadline-list');
        this.progressChart = document.getElementById('progress-chart');
    }

    loadDashboardData() {
        this.loadActivityFeed();
        this.loadMyTasks();
        this.loadDeadlines();
    }

    loadActivityFeed() {
        const activities = [
            {
                id: 1,
                user: {
                    name: 'Sarah Wilson',
                    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
                },
                action: 'completed task',
                target: 'Logo and branding assets',
                time: '2 hours ago',
                type: 'task_completed'
            },
            {
                id: 2,
                user: {
                    name: 'Mike Johnson',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
                },
                action: 'started working on',
                target: 'Responsive navigation',
                time: '4 hours ago',
                type: 'task_started'
            },
            {
                id: 3,
                user: {
                    name: 'John Doe',
                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
                },
                action: 'created new project',
                target: 'Mobile App Development',
                time: '1 day ago',
                type: 'project_created'
            },
            {
                id: 4,
                user: {
                    name: 'Alex Chen',
                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face'
                },
                action: 'commented on',
                target: 'CI/CD pipeline setup',
                time: '1 day ago',
                type: 'comment_added'
            },
            {
                id: 5,
                user: {
                    name: 'Sarah Wilson',
                    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
                },
                action: 'uploaded files to',
                target: 'Design homepage mockup',
                time: '2 days ago',
                type: 'file_uploaded'
            }
        ];

        const activityHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-avatar">
                    <img src="${activity.user.avatar}" alt="${activity.user.name}">
                </div>
                <div class="activity-content">
                    <div class="activity-text">
                        <strong>${activity.user.name}</strong> ${activity.action} 
                        <strong>${activity.target}</strong>
                    </div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            </div>
        `).join('');

        this.activityFeed.innerHTML = activityHTML;
    }

    loadMyTasks() {
        const myTasks = [
            {
                id: 1,
                title: 'Review homepage mockups',
                project: 'Website Redesign',
                priority: 'high',
                dueDate: '2024-02-28',
                completed: false
            },
            {
                id: 2,
                title: 'Update project timeline',
                project: 'Website Redesign',
                priority: 'medium',
                dueDate: '2024-03-01',
                completed: false
            },
            {
                id: 3,
                title: 'Team standup meeting',
                project: 'General',
                priority: 'low',
                dueDate: '2024-02-26',
                completed: true
            },
            {
                id: 4,
                title: 'Code review for navigation',
                project: 'Website Redesign',
                priority: 'medium',
                dueDate: '2024-03-02',
                completed: false
            },
            {
                id: 5,
                title: 'Client presentation prep',
                project: 'Marketing Campaign',
                priority: 'high',
                dueDate: '2024-02-29',
                completed: false
            }
        ];

        const tasksHTML = myTasks.map(task => {
            const dueDateClass = this.getDueDateClass(task.dueDate);
            const completedClass = task.completed ? 'completed' : '';
            
            return `
                <div class="task-item ${completedClass}" data-task-id="${task.id}">
                    <div class="task-checkbox ${task.completed ? 'completed' : ''}" 
                         onclick="dashboardManager.toggleTask(${task.id})">
                        ${task.completed ? '<i data-lucide="check"></i>' : ''}
                    </div>
                    <div class="task-content">
                        <div class="task-title">${task.title}</div>
                        <div class="task-meta">
                            <span class="task-project">${task.project}</span>
                            <span class="task-priority ${task.priority}">${task.priority}</span>
                            <span class="task-due ${dueDateClass}">${this.formatDate(task.dueDate)}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        this.myTasks.innerHTML = tasksHTML;

        // Re-initialize icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    loadDeadlines() {
        const deadlines = [
            {
                id: 1,
                title: 'Homepage design approval',
                project: 'Website Redesign',
                dueDate: '2024-02-28',
                status: 'due-soon'
            },
            {
                id: 2,
                title: 'CI/CD pipeline deployment',
                project: 'Website Redesign',
                dueDate: '2024-02-25',
                status: 'overdue'
            },
            {
                id: 3,
                title: 'User testing sessions',
                project: 'Mobile App',
                dueDate: '2024-03-10',
                status: 'upcoming'
            },
            {
                id: 4,
                title: 'Marketing campaign launch',
                project: 'Marketing Campaign',
                dueDate: '2024-05-01',
                status: 'upcoming'
            },
            {
                id: 5,
                title: 'Database optimization',
                project: 'Website Redesign',
                dueDate: '2024-02-29',
                status: 'due-soon'
            }
        ];

        const deadlinesHTML = deadlines.map(deadline => `
            <div class="deadline-item">
                <div class="deadline-content">
                    <div class="deadline-title">${deadline.title}</div>
                    <div class="deadline-project">${deadline.project}</div>
                </div>
                <div class="deadline-date ${deadline.status}">
                    ${this.formatDate(deadline.dueDate)}
                </div>
            </div>
        `).join('');

        this.deadlineList.innerHTML = deadlinesHTML;
    }

    initializeCharts() {
        if (typeof Chart !== 'undefined' && this.progressChart) {
            this.createProgressChart();
        }
    }

    createProgressChart() {
        const ctx = this.progressChart.getContext('2d');
        
        // Create gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, 'rgba(14, 165, 233, 0.8)');
        gradient.addColorStop(1, 'rgba(14, 165, 233, 0.1)');

        this.charts.progress = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Completed', 'In Progress', 'To Do', 'Review'],
                datasets: [{
                    data: [35, 25, 30, 10],
                    backgroundColor: [
                        '#10b981',
                        '#f59e0b',
                        '#64748b',
                        '#8b5cf6'
                    ],
                    borderWidth: 0,
                    cutout: '70%'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'rgba(255, 255, 255, 0.8)',
                            padding: 20,
                            usePointStyle: true,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        borderWidth: 1,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                },
                elements: {
                    arc: {
                        borderWidth: 0
                    }
                }
            }
        });

        // Add center text
        const centerText = {
            id: 'centerText',
            beforeDatasetsDraw(chart) {
                const { ctx, data } = chart;
                ctx.save();
                
                const total = data.datasets[0].data.reduce((a, b) => a + b, 0);
                const completed = data.datasets[0].data[0];
                const percentage = Math.round((completed / total) * 100);
                
                ctx.font = 'bold 24px Inter';
                ctx.fillStyle = 'white';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                
                const centerX = (chart.chartArea.left + chart.chartArea.right) / 2;
                const centerY = (chart.chartArea.top + chart.chartArea.bottom) / 2;
                
                ctx.fillText(percentage + '%', centerX, centerY - 10);
                
                ctx.font = '12px Inter';
                ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
                ctx.fillText('Complete', centerX, centerY + 15);
                
                ctx.restore();
            }
        };

        Chart.register(centerText);
    }

    toggleTask(taskId) {
        const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
        const checkbox = taskElement.querySelector('.task-checkbox');
        const isCompleted = checkbox.classList.contains('completed');

        if (isCompleted) {
            checkbox.classList.remove('completed');
            checkbox.innerHTML = '';
            taskElement.classList.remove('completed');
            window.app.showToast('Task marked as incomplete', 'info');
        } else {
            checkbox.classList.add('completed');
            checkbox.innerHTML = '<i data-lucide="check"></i>';
            taskElement.classList.add('completed');
            window.app.showToast('Task completed!', 'success');
        }

        // Re-initialize icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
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

    refresh() {
        this.loadDashboardData();
        
        // Refresh charts
        if (this.charts.progress) {
            this.charts.progress.update();
        }
    }

    updateStats() {
        // This would typically fetch real-time stats from an API
        const stats = {
            activeProjects: 12,
            tasksCompleted: 47,
            timeTracked: '156h',
            teamMembers: 8
        };

        // Update stat cards
        const statCards = document.querySelectorAll('.stat-card');
        if (statCards.length >= 4) {
            statCards[0].querySelector('h3').textContent = stats.activeProjects;
            statCards[1].querySelector('h3').textContent = stats.tasksCompleted;
            statCards[2].querySelector('h3').textContent = stats.timeTracked;
            statCards[3].querySelector('h3').textContent = stats.teamMembers;
        }
    }
}

// Initialize Dashboard Manager
document.addEventListener('DOMContentLoaded', () => {
    window.dashboardManager = new DashboardManager();
});
