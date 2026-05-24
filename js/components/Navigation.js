export default class Navigation {
    constructor() {
        this.mobileMenuHandler = this.mobileMenuHandler.bind(this);
    }

    init() {
        // Setup menu toggle
        const menuButton = document.querySelector('.menu-button');
        const closeButton = document.querySelector('.modal-close');
        const modal = document.querySelector('.mobile-nav-modal');

        if (menuButton) {
            menuButton.addEventListener('click', this.mobileMenuHandler);
        }

        if (closeButton) {
            closeButton.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Setup submenu toggles
        this.initMobileSubmenus();

        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    initMobileSubmenus() {
        const submenus = document.querySelectorAll('.mobile-nav-content li > a + ul');
        
        submenus.forEach(submenu => {
            const parent = submenu.parentElement;
            const parentLink = submenu.previousElementSibling;
            
            // Add classes and button
            parent.classList.add('has-submenu');
            const toggle = document.createElement('button');
            toggle.className = 'submenu-toggle';
            toggle.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                    <g fill="#F7F7F7" stroke-linecap="square" stroke-linejoin="miter" stroke-miterlimit="10">
                        <polyline fill="none" stroke="#F7F7F7" stroke-width="2" points="16,10 12,14 8,10" transform="translate(0, 0)"></polyline>
                    </g>
                </svg>
            `;
            parent.appendChild(toggle);

            // Clone parent link and add it as first item in submenu
            const parentLinkClone = parentLink.cloneNode(true);
            const parentListItem = document.createElement('li');
            parentListItem.className = 'submenu-parent-link';
            parentListItem.appendChild(parentLinkClone);
            submenu.insertBefore(parentListItem, submenu.firstChild);
            
            // Only toggle button opens submenu, parent link remains clickable
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                parent.classList.toggle('open');
            });
        });
    }

    mobileMenuHandler() {
        const modal = document.querySelector('.mobile-nav-modal');
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    render() {
        return `
            <nav class="main-nav">
                <div class="mobile-only-nav">
                    <button class="menu-button" aria-label="Open menu">Menu</button>
                </div>
                <!-- Desktop Navigation -->
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <!-- Collections Dropdown -->
                    <li>
                        <a href="products.html">Collections</a>
                        <ul>
                            <!-- Antiques Section -->
                            <li>
                                <a href="antiques.html">Antiques</a>
                                <ul>
                                    <li><a href="antiques-accessories.html">Accessories</a></li>
                                    <li><a href="antiques-ancestral-paintings.html">Ancestral Paintings &amp; Art</a></li>
                                    <li><a href="antiques-art.html">Art</a></li>
                                    <li><a href="antiques-beds.html">Beds</a></li>
                                    <li><a href="antiques-boxes.html">Boxes</a></li>
                                    <li><a href="antiques-cabinets.html">Cabinets</a></li>
                                    <li><a href="antiques-chairs-stools.html">Chairs &amp; Stools</a></li>
                                    <li><a href="antiques-chests.html">Chests</a></li>
                                    <li><a href="antiques-panels-screens.html">Panels &amp; Screens</a></li>
                                    <li><a href="antiques-tables.html">Tables</a></li>
                                </ul>
                            </li>
                            <!-- Other Collections -->
                            <li><a href="colour-revival-gallery.html">Colour Revival</a></li>
                            <li><a href="funkiental-gallery.html">Funkiental</a></li>
                            <li><a href="mantra-gallery.html">Mantra</a></li>
                            <!-- QD Originals Section -->
                            <li>
                                <a href="qd-designs.html">QD Originals</a>
                                <ul>
                                    <li><a href="qd-designs-accessories.html">QDD Accessories</a></li>
                                    <li><a href="qd-designs-art.html">QDD Art</a></li>
                                    <li><a href="qd-designs-furniture.html">QDD Furniture</a></li>
                                </ul>
                            </li>
                            <!-- Yin Yang Section -->
                            <li>
                                <a href="yin-yang-gallery.html">Yin Yang</a>
                                <ul>
                                    <li><a href="yin-yang-options.html">Yin Yang Options</a></li>
                                    <li><a href="colour-blast-gallery.html">Colour Blast</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>
                    <!-- Main Menu Items -->
                    <li><a href="new-shipment.html">New Shipment</a></li>
                    <li><a href="china-warehouse.html">China Warehouse</a></li>
                    <li><a href="whats-new.html">News</a></li>
                    <li><a href="qd-designs-projects.html">Projects</a></li>
                    <!-- Offers Section -->
                    <li>
                        <a href="outlet.html">Offers</a>
                        <ul>
                            <li><a href="outlet.html">Outlet</a></li>
                            <li><a href="sale.html">Sale</a></li>
                        </ul>
                    </li>
                    <li><a href="product-care.html">Product Care</a></li>
                    <li><a href="about.html">About Us</a></li>
                    <!-- Contact Section -->
                    <li>
                        <a href="contact.html">Contact</a>
                        <ul>
                            <li><a href="customer-service.html">Customer Service</a></li>
                            <li><a href="location.html">Location</a></li>
                        </ul>
                    </li>
                </ul>
            </nav>
            <div class="mobile-nav-modal">
                <div class="mobile-nav-content">
                    <button class="modal-close" aria-label="Close menu">&times;</button>
                    <nav>
                        <ul>
                            <li><a href="index.html">Home</a></li>
                            <li>
                                <a href="products.html">Collections</a>
                                <ul>
                                    <li>
                                        <a href="antiques.html">Antiques</a>
                                        <ul>
                                            <li><a href="antiques-accessories.html">Accessories</a></li>
                                            <li><a href="antiques-ancestral-paintings.html">Ancestral Paintings &amp; Art</a></li>
                                            <li><a href="antiques-art.html">Art</a></li>
                                            <li><a href="antiques-beds.html">Beds</a></li>
                                            <li><a href="antiques-boxes.html">Boxes</a></li>
                                            <li><a href="antiques-cabinets.html">Cabinets</a></li>
                                            <li><a href="antiques-chairs-stools.html">Chairs &amp; Stools</a></li>
                                            <li><a href="antiques-chests.html">Chests</a></li>
                                            <li><a href="antiques-panels-screens.html">Panels &amp; Screens</a></li>
                                            <li><a href="antiques-tables.html">Tables</a></li>
                                        </ul>
                                    </li>
                                    <li><a href="colour-revival-gallery.html">Colour Revival</a></li>
                                    <li><a href="funkiental-gallery.html">Funkiental</a></li>
                                    <li><a href="mantra-gallery.html">Mantra</a></li>
                                    <li>
                                        <a href="qd-designs.html">QD Originals</a>
                                        <ul>
                                            <li><a href="qd-designs-accessories.html">QDD Accessories</a></li>
                                            <li><a href="qd-designs-art.html">QDD Art</a></li>
                                            <li><a href="qd-designs-furniture.html">QDD Furniture</a></li>
                                        </ul>
                                    </li>
                                    <li>
                                        <a href="yin-yang-gallery.html">Yin Yang</a>
                                        <ul>
                                            <li><a href="yin-yang-options.html">Yin Yang Options</a></li>
                                            <li><a href="colour-blast-gallery.html">Colour Blast</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </li>
                            <li><a href="new-shipment.html">New Shipment</a></li>
                            <li><a href="china-warehouse.html">China Warehouse</a></li>
                            <li><a href="whats-new.html">News</a></li>
                            <li><a href="qd-designs-projects.html">Projects</a></li>
                            <li>
                                <a href="outlet.html">Offers</a>
                                <ul>
                                    <li><a href="outlet.html">Outlet</a></li>
                                    <li><a href="sale.html">Sale</a></li>
                                </ul>
                            </li>
                            <li><a href="product-care.html">Product Care</a></li>
                            <li><a href="about.html">About Us</a></li>
                            <li>
                                <a href="contact.html">Contact</a>
                                <ul>
                                    <li><a href="customer-service.html">Customer Service</a></li>
                                    <li><a href="location.html">Location</a></li>
                                </ul>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        `;
    }
} 