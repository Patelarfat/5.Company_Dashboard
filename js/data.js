export class DataManager {
    constructor() {
        this.storageKeys = {
            transactions: 'blueCarbon_transactions',
            listings: 'blueCarbon_listings'
        };
        this.initializeData();
    }

    initializeData() {
        // Initialize listings if not exists
        if (!localStorage.getItem(this.storageKeys.listings)) {
            localStorage.setItem(this.storageKeys.listings, JSON.stringify(this.getDefaultListings()));
        }

        // Initialize transactions if not exists
        if (!localStorage.getItem(this.storageKeys.transactions)) {
            localStorage.setItem(this.storageKeys.transactions, JSON.stringify(this.getDefaultTransactions()));
        }
    }

    getDefaultListings() {
        return [
            {
                id: 1,
                name: 'Om Pise',
                type: 'Farmer',
                project: 'Blue Carbon Mangrove Plantation',
                location: 'Solapur, Maharashtra',
                region: 'Maharashtra',
                creditsAvailable: 100,
                pricePerCredit: 200,
                verified: true,
                verificationDate: '2024-01-15',
                verificationBody: 'NCCR',
                description: 'Sustainable mangrove plantation project focused on coastal restoration and blue carbon sequestration. This project involves planting native mangrove species along the coast of Ratnagiri to create a natural barrier against coastal erosion while capturing significant amounts of carbon dioxide.',
                image: 'https://images.pexels.com/photos/1268139/pexels-photo-1268139.jpeg',
                auditTrail: [
                    { date: '2024-01-15', event: 'Project verified by NCCR', status: 'Completed' },
                    { date: '2024-01-10', event: 'Field inspection completed', status: 'Completed' },
                    { date: '2024-01-05', event: 'Application submitted', status: 'Completed' }
                ]
            },
            {
                id: 2,
                name: 'Mangrove Action Project',
                type: 'NGO',
                project: 'Coastal Blue Carbon Restoration',
                location: 'Konkan Coast',
                region: 'Konkan Coast',
                creditsAvailable: 500,
                pricePerCredit: 200,
                verified: true,
                verificationDate: '2024-01-20',
                verificationBody: 'NCCR',
                description: 'Large-scale coastal restoration initiative covering 50 hectares of degraded coastal wetlands. The project involves community participation and employs local fishing communities in mangrove restoration activities while creating sustainable livelihoods.',
                image: 'https://images.pexels.com/photos/1181721/pexels-photo-1181721.jpeg',
                auditTrail: [
                    { date: '2024-01-20', event: 'Project verified by NCCR', status: 'Completed' },
                    { date: '2024-01-15', event: 'Community engagement completed', status: 'Completed' },
                    { date: '2024-01-12', event: 'Environmental impact assessment', status: 'Completed' },
                    { date: '2024-01-08', event: 'Project proposal approved', status: 'Completed' }
                ]
            },
            {
                id: 3,
                name: 'Coastal Green Initiative',
                type: 'NGO',
                project: 'Sundarbans Blue Carbon Project',
                location: 'West Bengal',
                region: 'West Bengal',
                creditsAvailable: 750,
                pricePerCredit: 200,
                verified: true,
                verificationDate: '2024-01-25',
                verificationBody: 'NCCR',
                description: 'Conservation and restoration of mangrove ecosystems in the Sundarbans region, focusing on biodiversity conservation while maximizing carbon sequestration potential.',
                image: 'https://images.pexels.com/photos/1670187/pexels-photo-1670187.jpeg',
                auditTrail: [
                    { date: '2024-01-25', event: 'Project verified by NCCR', status: 'Completed' },
                    { date: '2024-01-18', event: 'Biodiversity survey completed', status: 'Completed' },
                    { date: '2024-01-10', event: 'Local permits obtained', status: 'Completed' }
                ]
            },
            {
                id: 4,
                name: 'Sagar Patil',
                type: 'Farmer',
                project: 'Backwater Mangrove Restoration',
                location: 'Goa',
                region: 'Goa',
                creditsAvailable: 150,
                pricePerCredit: 200,
                verified: false,
                verificationDate: null,
                verificationBody: null,
                description: 'Small-scale mangrove restoration in Goan backwaters, aimed at protecting local fishing grounds while contributing to carbon sequestration.',
                image: 'https://images.pexels.com/photos/4050302/pexels-photo-4050302.jpeg',
                auditTrail: [
                    { date: '2024-01-30', event: 'Application under review', status: 'Pending' },
                    { date: '2024-01-25', event: 'Initial documentation submitted', status: 'Completed' }
                ]
            },
            {
                id: 5,
                name: 'Blue Ocean Foundation',
                type: 'NGO',
                project: 'Tamil Nadu Coastal Restoration',
                location: 'Tamil Nadu',
                region: 'Tamil Nadu',
                creditsAvailable: 300,
                pricePerCredit: 200,
                verified: true,
                verificationDate: '2024-02-01',
                verificationBody: 'NCCR',
                description: 'Comprehensive coastal restoration program covering multiple sites along the Tamil Nadu coast, integrating mangrove plantation with community-based conservation efforts.',
                image: 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg',
                auditTrail: [
                    { date: '2024-02-01', event: 'Project verified by NCCR', status: 'Completed' },
                    { date: '2024-01-28', event: 'Final site inspection', status: 'Completed' },
                    { date: '2024-01-20', event: 'Community training completed', status: 'Completed' }
                ]
            }
        ];
    }

    getDefaultTransactions() {
        return [
            {
                id: Date.now(),
                date: new Date().toISOString(),
                status: 'Completed',
                sellerName: 'Om Pise',
                project: 'Blue Carbon Mangrove Plantation',
                location: 'Solapur, Maharashtra',
                credits: 1.0447,
                pricePerCredit: 200,
                total: 1.0447 * 200
            }
        ];
    }

    getListings() {
        const listings = localStorage.getItem(this.storageKeys.listings);
        return listings ? JSON.parse(listings) : [];
    }

    updateListing(id, updates) {
        const listings = this.getListings();
        const index = listings.findIndex(listing => listing.id === id);
        if (index !== -1) {
            listings[index] = { ...listings[index], ...updates };
            localStorage.setItem(this.storageKeys.listings, JSON.stringify(listings));
            return true;
        }
        return false;
    }

    getTransactions() {
        const transactions = localStorage.getItem(this.storageKeys.transactions);
        return transactions ? JSON.parse(transactions) : [];
    }

    addTransaction(transaction) {
        const transactions = this.getTransactions();
        const newTransaction = {
            id: Date.now(),
            date: new Date().toISOString(),
            status: 'Completed',
            ...transaction
        };
        transactions.unshift(newTransaction);
        localStorage.setItem(this.storageKeys.transactions, JSON.stringify(transactions));
        return newTransaction;
    }

    getStats() {
        const transactions = this.getTransactions();
        return {
            totalCredits: transactions.reduce((sum, t) => sum + t.credits, 0),
            activeTransactions: transactions.length,
            co2Impact: transactions.reduce((sum, t) => sum + t.credits, 0) * 2.3, // Assuming 2.3 tons CO2 per credit
            totalSpent: transactions.reduce((sum, t) => sum + t.total, 0)
        };
    }

    filterListings(filters) {
        let listings = this.getListings();

        if (filters.region) {
            listings = listings.filter(listing => listing.region === filters.region);
        }

        if (filters.sellerType) {
            listings = listings.filter(listing => listing.type === filters.sellerType);
        }

        if (filters.verified !== '') {
            const isVerified = filters.verified === 'true';
            listings = listings.filter(listing => listing.verified === isVerified);
        }

        return listings;
    }

    exportTransactionsCSV() {
        const transactions = this.getTransactions();
        const headers = ['Date', 'Seller', 'Credits', 'Price per Credit', 'Total', 'Status'];
        
        const csvContent = [
            headers.join(','),
            ...transactions.map(t => [
                new Date(t.date).toLocaleDateString(),
                t.sellerName,
                t.credits,
                `₹${t.pricePerCredit}`,
                `₹${t.total}`,
                t.status
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    }
}