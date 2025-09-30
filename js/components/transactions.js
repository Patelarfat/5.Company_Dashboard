export class Transactions {
    constructor(dataManager) {
        this.dataManager = dataManager;
    }

    init() {
        this.renderTransactions();
        this.setupExportButton();
    }

    renderTransactions() {
        const transactions = this.dataManager.getTransactions();
        const tbody = document.getElementById('transactionsTableBody');

        if (transactions.length === 0) {
            tbody.innerHTML = `
                <tr class="empty-row">
                    <td colspan="6">
                        <div class="empty-state">
                            <i class="fas fa-receipt"></i>
                            <p>No transactions yet. Make your first purchase!</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = transactions.map(transaction => `
            <tr>
                <td>${new Date(transaction.date).toLocaleDateString()}</td>
                <td>
                    <div>
                        <strong>${transaction.sellerName}</strong>
                        <br>
                        <small style="color: var(--gray-600);">${transaction.sellerType} • ${transaction.project}</small>
                    </div>
                </td>
                <td>${transaction.credits}</td>
                <td>₹${transaction.total.toLocaleString()}</td>
                <td>
                    <span class="status-badge completed">
                        ${transaction.status}
                    </span>
                </td>
                <td>
                    <button class="download-btn" onclick="window.transactionsComponent.downloadReceipt(${transaction.id})">
                        <i class="fas fa-download"></i> Download
                    </button>
                </td>
            </tr>
        `).join('');

        // Store reference for receipt downloads
        window.transactionsComponent = this;
    }

    setupExportButton() {
        const exportBtn = document.getElementById('exportTransactionsBtn');
        exportBtn.addEventListener('click', () => {
            this.dataManager.exportTransactionsCSV();
        });
    }

    downloadReceipt(transactionId) {
        const transactions = this.dataManager.getTransactions();
        const transaction = transactions.find(t => t.id === transactionId);
        
        if (!transaction) return;

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Header
        doc.setFontSize(20);
        doc.text('Blue Carbon Credits Receipt', 20, 30);
        
        doc.setFontSize(12);
        doc.text(`Receipt ID: BC-${transaction.id}`, 20, 45);
        doc.text(`Date: ${new Date(transaction.date).toLocaleString()}`, 20, 55);
        
        // Transaction details
        doc.text('Transaction Details:', 20, 75);
        doc.text(`Seller: ${transaction.sellerName} (${transaction.sellerType})`, 20, 85);
        doc.text(`Project: ${transaction.project}`, 20, 95);
        doc.text(`Location: ${transaction.location}`, 20, 105);
        doc.text(`Credits Purchased: ${transaction.credits}`, 20, 115);
        doc.text(`Price per Credit: ₹${transaction.pricePerCredit}`, 20, 125);
        doc.text(`Total Amount: ₹${transaction.total.toLocaleString()}`, 20, 135);
        doc.text(`Status: ${transaction.status}`, 20, 145);
        
        // Environmental impact
        const co2Impact = transaction.credits * 2.3;
        doc.text(`Environmental Impact: ${co2Impact.toFixed(1)} tons CO₂ offset`, 20, 165);
        
        // Footer
        doc.text('Thank you for supporting blue carbon initiatives!', 20, 200);
        doc.text('Blue Carbon Marketplace - Company Portal', 20, 210);
        
        doc.save(`Receipt_BC_${transaction.id}.pdf`);
    }
}