export class Dashboard {
    constructor(dataManager) {
        this.dataManager = dataManager;
    }

    init() {
        this.updateStats();
        this.updateRecentPurchases();
    }

    updateStats() {
        const stats = this.dataManager.getStats();
        
        document.getElementById('totalCredits').textContent = stats.totalCredits.toLocaleString();
        document.getElementById('activeTransactions').textContent = stats.activeTransactions;
        document.getElementById('co2Impact').textContent = stats.co2Impact.toFixed(1);
        document.getElementById('totalSpent').textContent = `₹${stats.totalSpent.toLocaleString()}`;
    }

    updateRecentPurchases() {
        const transactions = this.dataManager.getTransactions().slice(0, 5);
        const container = document.getElementById('recentPurchasesList');
        
        if (transactions.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-cart"></i>
                    <p>No recent purchases. Visit the marketplace to buy credits!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = transactions.map(transaction => `
            <div class="purchase-item">
                <div class="purchase-info">
                    <h4>${transaction.sellerName}</h4>
                    <p>${transaction.credits} credits • ${transaction.project}</p>
                </div>
                <div class="purchase-amount">
                    <div class="amount">₹${transaction.total.toLocaleString()}</div>
                    <div class="date">${new Date(transaction.date).toLocaleDateString()}</div>
                </div>
            </div>
        `).join('');
    }
}