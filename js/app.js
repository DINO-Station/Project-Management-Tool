// Main Application JavaScript
class ProjectFlowApp {
    constructor() {
        this.currentPage = 'dashboard';
        this.sidebarOpen = false;
        this.init();
    }

    init() {
        this.initializeElements();
        this.bindEvents();
        this.initializeIcons();
        this.hideLoadingScreen();
        this.loadSampleData();
    }

    initializeElements() {
        this.sidebar = document.getElementById('sidebar');
        this.mainContent = document.querySelector('.main-content');
        this.pageContent = document.getElementById('page-content');
        this.loadingScreen = document.getElementById('loading-screen');
        this.modalOverlay = document.getElementById('modal-overlay');
        this.toastContainer = document.getElementById('toast-container');
        this.currentPageTitle = document.getElementById('current-page-title');
    }

    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                this.navigateToPage(page);
            });
        });

        // Mobile menu toggle
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        if (mobileMenuToggle) {
            mobileMenuToggle.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }

        // Sidebar toggle
        const sidebarToggle = document.getElementById('sidebar-toggle');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                this.toggleSidebar();
            });
        }

        // Quick add button
        const quickAddBtn = document.getElementById('quick-add-btn');
        if (quickAddBtn) {
            quickAddBtn.addEventListener('click', () => {
                this.showQuickAddModal();
            });
        }

        // FAB (mobile)
        const fab = document.getElementById('fab');
        if (fab) {
            fab.addEventListener('click', () => {
                this.showQuickAddModal();
            });
        }

        // Modal close
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                this.hideModal();
            });
        });

        // Modal overlay click
        this.modalOverlay.addEventListener('click', (e) => {
            if (e.target === this.modalOverlay) {
                this.hideModal();
            }
        });

        // View switcher
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.switchView(btn.dataset.view);
            });
        });

        // Search functionality
        const searchInput = document.querySelector('.search-bar input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });

            // Keyboard shortcut for search
            document.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                    e.preventDefault();
                    searchInput.focus();
                }
            });
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });

        // Window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Click outside sidebar to close
        document.addEventListener('click', (e) => {
            if (this.sidebarOpen && !this.sidebar.contains(e.target) && 
                !e.target.closest('#mobile-menu-toggle')) {
                this.closeSidebar();
            }
        });
    }

    initializeIcons() {
        // Initialize Lucide icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    hideLoadingScreen() {
        setTimeout(() => {
            this.loadingScreen.classList.add('hidden');
        }, 1500);
    }

    navigateToPage(page) {
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');

        // Hide all pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });

        // Show target page
        const targetPage = document.getElementById(`${page}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = page;
            this.updatePageTitle(page);
            
            // Load page-specific content
            this.loadPageContent(page);
        }

        // Close sidebar on mobile
        if (window.innerWidth <= 1024) {
            this.closeSidebar();
        }
    }

    updatePageTitle(page) {
        const titles = {
            dashboard: 'Dashboard',
            projects: 'Projects',
            boards: 'Boards',
            calendar: 'Calendar',
            reports: 'Reports',
            'time-tracking': 'Time Tracking',
            team: 'Team',
            settings: 'Settings'
        };
        this.currentPageTitle.textContent = titles[page] || 'ProjectFlow';
    }

    loadPageContent(page) {
        switch (page) {
            case 'dashboard':
                this.loadDashboardContent();
                break;
            case 'boards':
                this.loadBoardsContent();
                break;
            case 'projects':
                this.loadProjectsContent();
                break;
            case 'calendar':
                this.loadCalendarContent();
                break;
            case 'reports':
                this.loadReportsContent();
                break;
            case 'time-tracking':
                this.loadTimeTrackingContent();
                break;
            case 'team':
                this.loadTeamContent();
                break;
            case 'settings':
                this.loadSettingsContent();
                break;
        }
    }

    loadDashboardContent() {
        // Dashboard content is loaded by dashboard.js
        if (window.dashboardManager) {
            window.dashboardManager.refresh();
        }
    }

    loadBoardsContent() {
        // Boards content is loaded by kanban.js
        if (window.kanbanManager) {
            window.kanbanManager.refresh();
        }
    }

    loadProjectsContent() {
        // Placeholder for projects content
        console.log('Loading projects content...');
    }

    loadCalendarContent() {
        // Placeholder for calendar content
        console.log('Loading calendar content...');
    }

    loadReportsContent() {
        // Placeholder for reports content
        console.log('Loading reports content...');
    }

    loadTimeTrackingContent() {
        // Placeholder for time tracking content
        console.log('Loading time tracking content...');
    }

    loadTeamContent() {
        // Placeholder for team content
        console.log('Loading team content...');
    }

    loadSettingsContent() {
        // Placeholder for settings content
        console.log('Loading settings content...');
    }

    toggleSidebar() {
        if (this.sidebarOpen) {
            this.closeSidebar();
        } else {
            this.openSidebar();
        }
    }

    openSidebar() {
        this.sidebar.classList.add('open');
        this.sidebarOpen = true;
        
        // Add overlay for mobile
        if (window.innerWidth <= 1024) {
            const overlay = document.createElement('div');
            overlay.className = 'sidebar-overlay active';
            overlay.addEventListener('click', () => this.closeSidebar());
            document.body.appendChild(overlay);
        }
    }

    closeSidebar() {
        this.sidebar.classList.remove('open');
        this.sidebarOpen = false;
        
        // Remove overlay
        const overlay = document.querySelector('.sidebar-overlay');
        if (overlay) {
            overlay.remove();
        }
    }

    switchView(view) {
        // Update active view button
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');

        // Switch view based on current page
        if (this.currentPage === 'boards' && window.kanbanManager) {
            window.kanbanManager.switchView(view);
        }
    }

    showQuickAddModal() {
        const modal = document.getElementById('quick-add-modal');
        this.modalOverlay.classList.add('active');
        
        // Bind quick add options
        document.querySelectorAll('.quick-add-option').forEach(option => {
            option.addEventListener('click', () => {
                const type = option.dataset.type;
                this.handleQuickAdd(type);
            });
        });
    }

    handleQuickAdd(type) {
        this.hideModal();
        
        switch (type) {
            case 'task':
                this.showTaskModal();
                break;
            case 'project':
                this.showProjectModal();
                break;
            case 'board':
                this.showBoardModal();
                break;
            case 'team':
                this.showTeamModal();
                break;
        }
    }

    showTaskModal() {
        this.showToast('Task creation modal would open here', 'info');
    }

    showProjectModal() {
        this.showToast('Project creation modal would open here', 'info');
    }

    showBoardModal() {
        this.showToast('Board creation modal would open here', 'info');
    }

    showTeamModal() {
        this.showToast('Team invitation modal would open here', 'info');
    }

    hideModal() {
        this.modalOverlay.classList.remove('active');
    }

    handleSearch(query) {
        if (query.length < 2) return;
        
        // Implement search functionality
        console.log('Searching for:', query);
        // This would typically make an API call or filter local data
    }

    handleKeyboardShortcuts(e) {
        // Global keyboard shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case '1':
                    e.preventDefault();
                    this.navigateToPage('dashboard');
                    break;
                case '2':
                    e.preventDefault();
                    this.navigateToPage('projects');
                    break;
                case '3':
                    e.preventDefault();
                    this.navigateToPage('boards');
                    break;
                case '4':
                    e.preventDefault();
                    this.navigateToPage('calendar');
                    break;
                case 'n':
                    e.preventDefault();
                    this.showQuickAddModal();
                    break;
            }
        }

        // Escape key to close modals
        if (e.key === 'Escape') {
            this.hideModal();
        }
    }

    handleResize() {
        // Handle responsive behavior
        if (window.innerWidth > 1024 && this.sidebarOpen) {
            this.closeSidebar();
        }
    }

    showToast(message, type = 'info', title = '') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const iconMap = {
            success: 'check-circle',
            error: 'x-circle',
            warning: 'alert-triangle',
            info: 'info'
        };

        toast.innerHTML = `
            <i data-lucide="${iconMap[type]}" class="toast-icon"></i>
            <div class="toast-content">
                ${title ? `<div class="toast-title">${title}</div>` : ''}
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close">
                <i data-lucide="x"></i>
            </button>
        `;

        this.toastContainer.appendChild(toast);

        // Initialize icons in toast
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        // Show toast
        setTimeout(() => toast.classList.add('show'), 100);

        // Auto remove after 5 seconds
        setTimeout(() => this.removeToast(toast), 5000);

        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.removeToast(toast);
        });
    }

    removeToast(toast) {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }

    loadSampleData() {
        // Load sample data for demonstration
        this.sampleData = {
            projects: [
                {
                    id: 1,
                    name: 'Website Redesign',
                    description: 'Complete overhaul of company website',
                    status: 'active',
                    progress: 65,
                    dueDate: '2024-03-15',
                    team: ['john', 'sarah', 'mike'],
                    priority: 'high'
                },
                {
                    id: 2,
                    name: 'Mobile App Development',
                    description: 'Native iOS and Android app',
                    status: 'active',
                    progress: 30,
                    dueDate: '2024-04-20',
                    team: ['alex', 'emma', 'david'],
                    priority: 'medium'
                },
                {
                    id: 3,
                    name: 'Marketing Campaign',
                    description: 'Q2 product launch campaign',
                    status: 'planning',
                    progress: 15,
                    dueDate: '2024-05-01',
                    team: ['lisa', 'tom', 'jenny'],
                    priority: 'high'
                }
            ],
            tasks: [
                {
                    id: 1,
                    title: 'Design homepage mockup',
                    description: 'Create wireframes and high-fidelity mockups for the new homepage',
                    status: 'todo',
                    priority: 'high',
                    assignee: 'sarah',
                    dueDate: '2024-02-28',
                    project: 1,
                    labels: ['design', 'frontend'],
                    progress: 0,
                    checklist: [
                        { text: 'Research competitor websites', completed: true },
                        { text: 'Create wireframes', completed: true },
                        { text: 'Design mockups', completed: false },
                        { text: 'Get stakeholder approval', completed: false }
                    ]
                },
                {
                    id: 2,
                    title: 'Implement responsive navigation',
                    description: 'Build mobile-friendly navigation component',
                    status: 'in-progress',
                    priority: 'medium',
                    assignee: 'mike',
                    dueDate: '2024-03-05',
                    project: 1,
                    labels: ['frontend', 'development'],
                    progress: 60,
                    timeTracked: '4h 30m'
                },
                {
                    id: 3,
                    title: 'Set up CI/CD pipeline',
                    description: 'Configure automated testing and deployment',
                    status: 'review',
                    priority: 'high',
                    assignee: 'john',
                    dueDate: '2024-02-25',
                    project: 1,
                    labels: ['devops', 'infrastructure'],
                    progress: 90
                },
                {
                    id: 4,
                    title: 'Content migration',
                    description: 'Migrate existing content to new CMS',
                    status: 'done',
                    priority: 'low',
                    assignee: 'sarah',
                    dueDate: '2024-02-20',
                    project: 1,
                    labels: ['content'],
                    progress: 100,
                    completedDate: '2024-02-18'
                }
            ],
            team: [
                {
                    id: 'john',
                    name: 'John Doe',
                    role: 'Project Manager',
                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
                    email: 'john@company.com',
                    status: 'online'
                },
                {
                    id: 'sarah',
                    name: 'Sarah Wilson',
                    role: 'UI/UX Designer',
                    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
                    email: 'sarah@company.com',
                    status: 'online'
                },
                {
                    id: 'mike',
                    name: 'Mike Johnson',
                    role: 'Frontend Developer',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
                    email: 'mike@company.com',
                    status: 'away'
                },
                {
                    id: 'alex',
                    name: 'Alex Chen',
                    role: 'Mobile Developer',
                    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
                    email: 'alex@company.com',
                    status: 'offline'
                }
            ]
        };

        // Make sample data globally available
        window.sampleData = this.sampleData;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ProjectFlowApp();
});
