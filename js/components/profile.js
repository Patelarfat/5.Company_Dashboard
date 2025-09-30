export class Profile {
    constructor(dataManager) {
        this.dataManager = dataManager;
    }

    init() {
        this.updateProfileStats();
        this.updateSustainabilityBadge();
    }

    updateProfileStats() {
        const stats = this.dataManager.getStats();
        
        document.getElementById('profileCredits').textContent = stats.totalCredits;
        document.getElementById('profileCO2').textContent = `${stats.co2Impact.toFixed(1)} tons`;
        
        // Estimate mangroves supported (rough calculation)
        const mangrovesSupported = Math.floor(stats.totalCredits / 2); // 2 credits per mangrove tree
        document.getElementById('profileMangroves').textContent = mangrovesSupported;
    }

    updateSustainabilityBadge() {
        const stats = this.dataManager.getStats();
        const badgeElement = document.getElementById('sustainabilityBadge');
        const levelElement = document.getElementById('badgeLevel');
        
        let level = 'Getting Started';
        let color = '#6b7280'; // gray
        
        if (stats.totalCredits >= 1000) {
            level = 'Carbon Champion';
            color = '#059669'; // green
        } else if (stats.totalCredits >= 500) {
            level = 'Environmental Leader';
            color = '#2563eb'; // blue
        } else if (stats.totalCredits >= 100) {
            level = 'Sustainability Advocate';
            color = '#f59e0b'; // orange
        } else if (stats.totalCredits >= 25) {
            level = 'Eco Conscious';
            color = '#8b5cf6'; // purple
        }
        
        levelElement.textContent = level;
        badgeElement.style.backgroundColor = color;
    }
}