export class Reports {
    constructor(dataManager) {
        this.dataManager = dataManager;
        this.charts = {};
    }

    init() {
        this.setupExportButton();
        this.renderCharts();
    }

    setupExportButton() {
        const exportBtn = document.getElementById('exportReportPDF');
        exportBtn.addEventListener('click', () => {
            this.exportReportPDF();
        });
    }

    renderCharts() {
        this.renderSellerTypeChart();
        this.renderMonthlyChart();
        this.renderRegionChart();
        this.renderImpactChart();
    }

    renderSellerTypeChart() {
        const transactions = this.dataManager.getTransactions();
        const sellerData = transactions.reduce((acc, t) => {
            acc[t.sellerType] = (acc[t.sellerType] || 0) + t.credits;
            return acc;
        }, {});

        const ctx = document.getElementById('sellerTypeChart').getContext('2d');
        
        if (this.charts.sellerType) {
            this.charts.sellerType.destroy();
        }

        this.charts.sellerType = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(sellerData).length ? Object.keys(sellerData) : ['No Data'],
                datasets: [{
                    data: Object.keys(sellerData).length ? Object.values(sellerData) : [1],
                    backgroundColor: ['#2563eb', '#059669', '#f59e0b'],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    renderMonthlyChart() {
        const transactions = this.dataManager.getTransactions();
        const monthlyData = transactions.reduce((acc, t) => {
            const month = new Date(t.date).toLocaleString('default', { month: 'short', year: 'numeric' });
            acc[month] = (acc[month] || 0) + t.credits;
            return acc;
        }, {});

        const ctx = document.getElementById('monthlyChart').getContext('2d');
        
        if (this.charts.monthly) {
            this.charts.monthly.destroy();
        }

        this.charts.monthly = new Chart(ctx, {
            type: 'line',
            data: {
                labels: Object.keys(monthlyData).length ? Object.keys(monthlyData) : ['No Data'],
                datasets: [{
                    label: 'Credits Purchased',
                    data: Object.keys(monthlyData).length ? Object.values(monthlyData) : [0],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    renderRegionChart() {
        const transactions = this.dataManager.getTransactions();
        const regionData = transactions.reduce((acc, t) => {
            const region = t.location.split(',').pop().trim();
            acc[region] = (acc[region] || 0) + t.credits;
            return acc;
        }, {});

        const ctx = document.getElementById('regionChart').getContext('2d');
        
        if (this.charts.region) {
            this.charts.region.destroy();
        }

        this.charts.region = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(regionData).length ? Object.keys(regionData) : ['No Data'],
                datasets: [{
                    label: 'Credits by Region',
                    data: Object.keys(regionData).length ? Object.values(regionData) : [0],
                    backgroundColor: '#059669',
                    borderColor: '#047857',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    renderImpactChart() {
        const transactions = this.dataManager.getTransactions();
        const impactData = transactions.reduce((acc, t) => {
            const month = new Date(t.date).toLocaleString('default', { month: 'short', year: 'numeric' });
            acc[month] = (acc[month] || 0) + (t.credits * 2.3); // 2.3 tons CO2 per credit
            return acc;
        }, {});

        const ctx = document.getElementById('impactChart').getContext('2d');
        
        if (this.charts.impact) {
            this.charts.impact.destroy();
        }

        this.charts.impact = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: Object.keys(impactData).length ? Object.keys(impactData) : ['No Data'],
                datasets: [{
                    label: 'CO₂ Offset (tons)',
                    data: Object.keys(impactData).length ? Object.values(impactData) : [0],
                    backgroundColor: '#f59e0b',
                    borderColor: '#d97706',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    exportReportPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        const stats = this.dataManager.getStats();
        
        // Header
        doc.setFontSize(20);
        doc.text('Blue Carbon Credits Report', 20, 30);
        doc.setFontSize(12);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 45);
        
        // Summary statistics
        doc.text('Summary Statistics:', 20, 65);
        doc.text(`Total Credits Purchased: ${stats.totalCredits}`, 30, 75);
        doc.text(`Total Investment: ₹${stats.totalSpent.toLocaleString()}`, 30, 85);
        doc.text(`CO₂ Impact: ${stats.co2Impact.toFixed(1)} tons`, 30, 95);
        doc.text(`Active Transactions: ${stats.activeTransactions}`, 30, 105);
        
        // Recent transactions
        const transactions = this.dataManager.getTransactions().slice(0, 10);
        if (transactions.length > 0) {
            doc.text('Recent Transactions:', 20, 125);
            let yPos = 135;
            
            transactions.forEach(t => {
                if (yPos > 250) {
                    doc.addPage();
                    yPos = 20;
                }
                doc.text(`${new Date(t.date).toLocaleDateString()} - ${t.sellerName}: ${t.credits} credits (₹${t.total.toLocaleString()})`, 30, yPos);
                yPos += 10;
            });
        }
        
        doc.save(`Blue_Carbon_Report_${new Date().toISOString().split('T')[0]}.pdf`);
    }
}