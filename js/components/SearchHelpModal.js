export default class SearchHelpModal {
    constructor() {
        this.handleModalToggle = this.handleModalToggle.bind(this);
        // Calculate scrollbar width once
        this.scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        document.documentElement.style.setProperty('--scrollbar-width', `${this.scrollbarWidth}px`);
    }

    render() {
        return `
            <div class="modal" id="searchHelpModal">
                <div class="modal-content">
                    <button class="modal-close" aria-label="Close search help">&times;</button>
                    <h2>Search Help</h2>
                    
                    <div class="search-help-content">
                        <p><strong>Please type in either a keyword:</strong></p>
                        <p>eg: Cabinets, Chests, Chairs, Tables, Beds, Screens, Boxes, Accessories, Art ...</p>
                        
                        <p><strong>or the Code:</strong></p>
                        <p>eg: TSH-8888 or part of a Code: TSH- etc</p>
                        
                        <p>and then press the GO button</p>
                    </div>
                </div>
            </div>
        `;
    }

    init() {
        // Add event listeners for modal functionality
        const searchHelpLink = document.querySelector('.search-help');
        const modal = document.querySelector('#searchHelpModal');
        const closeButton = modal?.querySelector('.modal-close');

        if (searchHelpLink) {
            searchHelpLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleModalToggle(true);
            });
        }

        if (closeButton) {
            closeButton.addEventListener('click', () => {
                this.handleModalToggle(false);
            });
        }

        // Close modal when clicking outside
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.handleModalToggle(false);
                }
            });
        }
    }

    handleModalToggle(show) {
        const modal = document.querySelector('#searchHelpModal');
        if (modal) {
            modal.classList.toggle('show', show);
            document.body.classList.toggle('modal-open', show);
        }
    }
} 