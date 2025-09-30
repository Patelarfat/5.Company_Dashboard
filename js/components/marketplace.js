export class Marketplace {
    constructor(dataManager, modal) {
        this.dataManager = dataManager;
        this.modal = modal;
        this.currentFilters = {
            region: '',
            sellerType: '',
            verified: ''
        };
    }

    init() {
        this.setupFilters();
        this.renderListings();
    }

    setupFilters() {
        const regionFilter = document.getElementById('regionFilter');
        const sellerFilter = document.getElementById('sellerFilter');
        const verifiedFilter = document.getElementById('verifiedFilter');

        [regionFilter, sellerFilter, verifiedFilter].forEach(filter => {
            filter.addEventListener('change', (e) => {
                this.currentFilters[e.target.id.replace('Filter', '')] = e.target.value;
                this.renderListings();
            });
        });
    }

    renderListings() {
        const listings = this.dataManager.filterListings(this.currentFilters);
        const container = document.getElementById('marketplaceListings');

        if (listings.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <i class="fas fa-search"></i>
                    <p>No listings match your current filters.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = listings.map(listing => this.createListingCard(listing)).join('');
        
        // Add event listeners
        this.attachListingEventListeners();
    }

    createListingCard(listing) {
        return `
            <div class="listing-card" data-id="${listing.id}">
                <div class="listing-header-section">
                    ${listing.verified ? `
                        <div class="verified-badge">
                            <i class="fas fa-check-circle"></i>
                            NCCR Verified
                        </div>
                    ` : ''}
                </div>
                <div class="listing-content">
                    <div class="listing-header">
                        <div class="seller-info">
                            <h3>${listing.name}</h3>
                            <span class="seller-type">${listing.type}</span>
                        </div>
                        <div class="price-info">
                            <div class="price">₹${listing.pricePerCredit}</div>
                            <div class="per-credit">per credit</div>
                        </div>
                    </div>
                    <div class="project-details">
                        <p><strong>Project:</strong> ${listing.project}</p>
                        <p class="location"><i class="fas fa-map-marker-alt"></i> ${listing.location}</p>
                        ${listing.verified ? `
                            <p><i class="fas fa-certificate"></i> Verified by ${listing.verificationBody} on ${new Date(listing.verificationDate).toLocaleDateString()}</p>
                        ` : `
                            <p><i class="fas fa-clock"></i> Verification pending</p>
                        `}
                    </div>
                    <div class="credits-available">
                        <span class="label">Credits Available:</span>
                        <span class="value">${listing.creditsAvailable}</span>
                    </div>
                    <div class="listing-actions">
                        <button class="btn-primary buy-btn" data-id="${listing.id}" ${listing.creditsAvailable === 0 ? 'disabled' : ''}>
                            <i class="fas fa-shopping-cart"></i>
                            ${listing.creditsAvailable === 0 ? 'Sold Out' : 'Buy Now'}
                        </button>
                        <button class="btn-secondary details-btn" data-id="${listing.id}">
                            <i class="fas fa-info-circle"></i>
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    attachListingEventListeners() {
        // Buy Now buttons
        document.querySelectorAll('.buy-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const listingId = parseInt(e.target.dataset.id);
                this.showPurchaseModal(listingId);
            });
        });

        // View Details buttons
        document.querySelectorAll('.details-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const listingId = parseInt(e.target.dataset.id);
                this.showDetailsModal(listingId);
            });
        });
    }

    showDetailsModal(listingId) {
        const listings = this.dataManager.getListings();
        const listing = listings.find(l => l.id === listingId);
        
        if (!listing) return;

        const content = `
            <div class="project-detail-card">
                <div class="detail-section">
                    <h3>Project Information</h3>
                    <div class="detail-row">
                        <span class="detail-label">Seller Name:</span>
                        <span class="detail-value">${listing.name}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Seller Type:</span>
                        <span class="detail-value">${listing.type}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Project Type:</span>
                        <span class="detail-value">${listing.project}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Location:</span>
                        <span class="detail-value">${listing.location}</span>
                    </div>
                </div>

                <div class="detail-section">
                    <h3>Credit Information</h3>
                    <div class="detail-row">
                        <span class="detail-label">Credits Available:</span>
                        <span class="detail-value">${listing.creditsAvailable}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Price per Credit:</span>
                        <span class="detail-value">₹${listing.pricePerCredit}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Total Value:</span>
                        <span class="detail-value">₹${(listing.creditsAvailable * listing.pricePerCredit).toLocaleString()}</span>
                    </div>
                </div>

                ${listing.verified ? `
                    <div class="detail-section">
                        <h3>Verification</h3>
                        <div class="detail-row">
                            <span class="detail-label">Status:</span>
                            <span class="detail-value" style="color: var(--success); font-weight: 600;">✓ Verified</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Verification Body:</span>
                            <span class="detail-value">${listing.verificationBody}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Verification Date:</span>
                            <span class="detail-value">${new Date(listing.verificationDate).toLocaleDateString()}</span>
                        </div>
                    </div>
                ` : `
                    <div class="detail-section">
                        <h3>Verification</h3>
                        <div class="detail-row">
                            <span class="detail-label">Status:</span>
                            <span class="detail-value" style="color: var(--warning); font-weight: 600;">⏳ Pending Verification</span>
                        </div>
                    </div>
                `}

                <div class="detail-section">
                    <h3>Project Description</h3>
                    <p style="color: var(--gray-700); line-height: 1.6;">${listing.description}</p>
                </div>

                <div class="detail-section">
                    <h3>Audit Trail</h3>
                    ${listing.auditTrail.map(event => `
                        <div class="detail-row">
                            <span class="detail-label">${new Date(event.date).toLocaleDateString()}:</span>
                            <span class="detail-value">${event.event} (${event.status})</span>
                        </div>
                    `).join('')}
                </div>

                <div style="margin-top: 24px; text-align: center;">
                    <button class="btn-primary" onclick="document.getElementById('projectModal').querySelector('.close').click(); document.querySelector('[data-id=\\"${listing.id}\\"] .buy-btn').click();" ${listing.creditsAvailable === 0 ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i>
                        ${listing.creditsAvailable === 0 ? 'Sold Out' : 'Buy Now'}
                    </button>
                </div>
            </div>
        `;

        this.modal.showModal('projectModal', `${listing.project} - Details`, content);
    }

    showPurchaseModal(listingId) {
        const listings = this.dataManager.getListings();
        const listing = listings.find(l => l.id === listingId);
        
        if (!listing || listing.creditsAvailable === 0) return;

        const content = `
            <div class="purchase-form">
                <div class="project-summary" style="background: var(--gray-50); padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    <h4>${listing.name} - ${listing.project}</h4>
                    <p style="color: var(--gray-600); margin: 4px 0;"><i class="fas fa-map-marker-alt"></i> ${listing.location}</p>
                    <p style="color: var(--gray-600);"><strong>Price:</strong> ₹${listing.pricePerCredit} per credit</p>
                </div>

                <div class="quantity-selector">
                    <label for="creditQuantity" style="font-weight: 600; margin-right: 12px;">Credits to purchase:</label>
                    <input type="number" id="creditQuantity" class="quantity-input" min="1" max="${listing.creditsAvailable}" value="1">
                    <span style="color: var(--gray-600); font-size: 14px;">Max: ${listing.creditsAvailable}</span>
                </div>

                <div class="total-calculation" id="totalCalculation">
                    <div class="total-row">
                        <span>Credits:</span>
                        <span id="calcCredits">1</span>
                    </div>
                    <div class="total-row">
                        <span>Price per credit:</span>
                        <span>₹${listing.pricePerCredit}</span>
                    </div>
                    <div class="total-row">
                        <span>Total Amount:</span>
                        <span id="calcTotal">₹${listing.pricePerCredit}</span>
                    </div>
                </div>

                <div class="purchase-actions" style="display: flex; gap: 12px; margin-top: 16px;">
                    <button class="btn-secondary" style="flex: 1;" onclick="document.getElementById('purchaseModal').querySelector('.close').click();">Cancel</button>
                    <button class="btn-primary" style="flex: 1;" id="confirmPurchaseBtn" data-listing-id="${listingId}">
                        <i class="fas fa-credit-card"></i>
                        Confirm Purchase
                    </button>
                </div>
            </div>
        `;

        this.modal.showModal('purchaseModal', 'Purchase Carbon Credits', content);

        // Setup quantity change handler
        const quantityInput = document.getElementById('creditQuantity');
        const updateCalculation = () => {
            const quantity = parseInt(quantityInput.value) || 1;
            const total = quantity * listing.pricePerCredit;
            document.getElementById('calcCredits').textContent = quantity;
            document.getElementById('calcTotal').textContent = `₹${total.toLocaleString()}`;
        };

        quantityInput.addEventListener('input', updateCalculation);

        // Setup confirm purchase handler
        document.getElementById('confirmPurchaseBtn').addEventListener('click', () => {
            const quantity = parseInt(quantityInput.value) || 1;
            this.processPurchase(listingId, quantity);
        });
    }

    processPurchase(listingId, quantity) {
        const listings = this.dataManager.getListings();
        const listing = listings.find(l => l.id === listingId);
        
        if (!listing || quantity > listing.creditsAvailable) {
            alert('Error: Invalid purchase request');
            return;
        }

        // Create transaction
        const transaction = {
            listingId: listingId,
            sellerName: listing.name,
            sellerType: listing.type,
            project: listing.project,
            location: listing.location,
            credits: quantity,
            pricePerCredit: listing.pricePerCredit,
            total: quantity * listing.pricePerCredit
        };

        // Add transaction
        const newTransaction = this.dataManager.addTransaction(transaction);

        // Update listing credits
        this.dataManager.updateListing(listingId, {
            creditsAvailable: listing.creditsAvailable - quantity
        });

        // Generate receipt
        this.generateReceipt(newTransaction);

        // Close modal and refresh
        this.modal.hideModal();
        this.renderListings();

        // Show success message
        alert(`Purchase successful! ${quantity} credits purchased for ₹${transaction.total.toLocaleString()}. Receipt has been generated.`);
    }

    generateReceipt(transaction) {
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