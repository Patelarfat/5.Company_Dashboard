export class Modal {
    constructor() {
        this.currentModal = null;
    }

    showModal(modalId, title, content) {
        const modal = document.getElementById(modalId);
        const titleElement = modal.querySelector('.modal-header h2');
        const contentElement = modal.querySelector('.modal-body');
        
        titleElement.textContent = title;
        contentElement.innerHTML = content;
        
        modal.classList.add('show');
        this.currentModal = modalId;
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    hideModal() {
        if (this.currentModal) {
            const modal = document.getElementById(this.currentModal);
            modal.classList.remove('show');
            this.currentModal = null;
            
            // Restore body scroll
            document.body.style.overflow = '';
        }
    }
}