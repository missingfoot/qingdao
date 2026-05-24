import Header from './components/Header.js';
import Navigation from './components/Navigation.js';
import Footer from './components/Footer.js';
import BannerSlider from './components/BannerSlider.js';
import CollectionsGrid from './components/CollectionsGrid.js';
import Sidebar from './components/Sidebar.js';
import SearchHelpModal from './components/SearchHelpModal.js';
import QuickLinks from './components/QuickLinks.js';
import FooterQuickLinks from './components/FooterQuickLinks.js';

class App {
    constructor() {
        this.header = new Header();
        this.navigation = new Navigation();
        this.bannerSlider = new BannerSlider();
        this.collectionsGrid = new CollectionsGrid();
        this.footer = new Footer();
        this.searchHelpModal = new SearchHelpModal();
        this.footerQuickLinks = new FooterQuickLinks();
        this.init();
    }

    init() {
        // Initialize components
        const headerElement = document.querySelector('.main-header');
        const navElement = document.querySelector('.main-nav');
        const sliderContainer = document.querySelector('.banner-slider-container');
        const collectionsContainer = document.querySelector('.collections-grid-container');
        const sidebarContainer = document.querySelector('.sidebar-container');
        const footerElement = document.querySelector('.main-footer');
        const modalContainer = document.querySelector('.modal-container');

        if (headerElement) headerElement.innerHTML = this.header.render();
        if (navElement) {
            navElement.outerHTML = this.navigation.render();
            this.navigation.init();
        }
        if (sliderContainer) {
            sliderContainer.innerHTML = this.bannerSlider.render();
            this.bannerSlider.init();
        }
        if (collectionsContainer) {
            collectionsContainer.innerHTML = this.collectionsGrid.render();
        }
        if (sidebarContainer) {
            const sidebar = new Sidebar(sidebarContainer);
            sidebarContainer.innerHTML = sidebar.render();
            
            // Initialize any QuickLinks buttons
            const quickLinks = new QuickLinks();
            quickLinks.init();
        }
        if (footerElement) footerElement.outerHTML = this.footer.render();
        if (modalContainer) {
            modalContainer.innerHTML = this.searchHelpModal.render();
            this.searchHelpModal.init();
        }

        const footerQuickLinksContainer = document.querySelector('.footer-quick-links-container');
        if (footerQuickLinksContainer) {
            footerQuickLinksContainer.innerHTML = this.footerQuickLinks.render();
        }

        // Initialize event listeners after DOM elements are added
        this.initEventListeners();
    }

    initEventListeners() {
        const menuButton = document.querySelector('.menu-button');
        const modalCloseButton = document.querySelector('.modal-close');
        
        if (menuButton) {
            menuButton.addEventListener('click', this.navigation.mobileMenuHandler);
        }
        
        if (modalCloseButton) {
            modalCloseButton.addEventListener('click', () => {
                const modal = document.querySelector('.mobile-nav-modal');
                if (modal) modal.classList.remove('active');
            });
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new App();
}); 