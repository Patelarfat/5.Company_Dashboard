export class AuthManager {
    constructor() {
        this.storageKey = 'blueCarbon_auth';
        this.demoCredentials = {
            email: 'demo@company.com',
            password: 'demo123'
        };
    }

    login(email, password) {
        // Simple demo authentication
        if (email === this.demoCredentials.email && password === this.demoCredentials.password) {
            const authData = {
                email,
                loginTime: new Date().toISOString(),
                company: 'Demo Company Ltd.'
            };
            localStorage.setItem(this.storageKey, JSON.stringify(authData));
            return true;
        }
        return false;
    }

    logout() {
        localStorage.removeItem(this.storageKey);
    }

    isLoggedIn() {
        return localStorage.getItem(this.storageKey) !== null;
    }

    getCurrentUser() {
        const authData = localStorage.getItem(this.storageKey);
        return authData ? JSON.parse(authData) : null;
    }
}