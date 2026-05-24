export default class SearchBar {
    render() {
        return `
            <form class="search-form" action="search-results.html" method="get">
                <div class="search-container">
                    <input type="search" name="search" placeholder="Search" aria-label="Search products">
                    <button type="submit" class="search-button">
                        <img src="images/go.gif" alt="Search">
                    </button>
                </div>
                <a href="#" class="search-help" data-modal="search-help">Search Help</a>
            </form>
        `;
    }
} 