import SearchBar from './SearchBar.js';
import SocialLinks from './SocialLinks.js';
import QuickLinks from './QuickLinks.js';
import ProductsList from './ProductsList.js';

export default class Sidebar {
    constructor(element) {
        // Only SearchBar by default, explicitly opt-in to other components
        this.config = {
            showSocialLinks: element.dataset.showSocial === 'true',
            showQuickLinks: element.dataset.showQuicklinks === 'true',
            showProductsList: element.dataset.showProductsList === 'true'
        };

        this.searchBar = new SearchBar();
        this.components = {
            socialLinks: this.config.showSocialLinks ? new SocialLinks() : null,
            quickLinks: this.config.showQuickLinks ? new QuickLinks() : null,
            productsList: this.config.showProductsList ? new ProductsList() : null
        };
    }

    render() {
        return `
            <aside class="sidebar">
                ${this.searchBar.render()}
                ${this.components.socialLinks ? this.components.socialLinks.render() : ''}
                ${this.components.quickLinks ? this.components.quickLinks.render() : ''}
                ${this.components.productsList ? this.components.productsList.render() : ''}
            </aside>
        `;
    }
} 