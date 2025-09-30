import { AuthManager } from './auth.js';
import { DataManager } from './data.js';
import { Dashboard } from './components/dashboard.js';
import { Marketplace } from './components/marketplace.js';
import { Transactions } from './components/transactions.js';
import { Reports } from './components/reports.js';
import { Profile } from './components/profile.js';
import { Modal } from './components/modal.js';

class App {
    constructor() {
        this.authManager = new AuthManager();
        this.dataManager = new DataManager();
        this.modal = new Modal();
        
        this.components = {
            dashboard: new Dashboard(this.dataManager),
            marketplace: new Marketplace(this.dataManager, this.modal),
            transactions: new Transactions(this.dataManager),
            reports: new Reports(this.dataManager),
            profile: new Profile(this.dataManager)
        };

        this.currentPage = 'dashboard';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthState();
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        loginForm.addEventListener('submit', (e) => this.handleLogin(e));

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        logoutBtn.addEventListener('click', () => this.handleLogout());

        // Navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => this.handleNavigation(e));
        });

        // Modal close buttons
        const closeButtons = document.querySelectorAll('.close');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => this.modal.hideModal());
        });

        // Click outside modal to close
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.modal.hideModal();
            }
        });
    }

    handleLogin(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');

        if (this.authManager.login(email, password)) {
            this.showApp();
        } else {
            alert('Invalid credentials. Please try: demo@company.com / demo123');
        }
    }

    handleLogout() {
        this.authManager.logout();
        this.hideApp();
    }

    handleNavigation(e) {
        e.preventDefault();
        const page = e.currentTarget.dataset.page;
        this.navigateToPage(page);
    }

    navigateToPage(page) {
        if (page === this.currentPage) return;

        // Update navigation state
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');

        // Update page content
        document.querySelectorAll('.page-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(`${page}Page`).classList.add('active');

        // Update page title
        const pageTitle = document.getElementById('pageTitle');
        pageTitle.textContent = page.charAt(0).toUpperCase() + page.slice(1);

        this.currentPage = page;

        // Initialize the component if needed
        if (this.components[page] && typeof this.components[page].init === 'function') {
            this.components[page].init();
        }
    }

    checkAuthState() {
        if (this.authManager.isLoggedIn()) {
            this.showApp();
        } else {
            this.hideApp();
        }
    }

    showApp() {
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('appContainer').classList.remove('hidden');
        this.initializeApp();
    }

    hideApp() {
        document.getElementById('loginScreen').classList.remove('hidden');
        document.getElementById('appContainer').classList.add('hidden');
    }

    initializeApp() {
        // Initialize all components
        Object.values(this.components).forEach(component => {
            if (typeof component.init === 'function') {
                component.init();
            }
        });

        // Navigate to dashboard
        this.navigateToPage('dashboard');
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new App();
});