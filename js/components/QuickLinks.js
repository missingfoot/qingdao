import Button from './Button.js';

export default class QuickLinks {
    render() {
        return `
            <nav class="quick-links">
                <div class="button-container" 
                    data-url="form.html"
                    data-text="Register for Updates"
                    data-button-type="light"
                    data-text-size="reg"
                    data-width="full">
                </div>

                <div class="button-container"
                    data-url="new-shipment.html"
                    data-text="What's New"
                    data-button-type="light"
                    data-text-size="reg"
                    data-width="full">
                </div>

                <div class="button-container"
                    data-url="contact.html"
                    data-text="Contact us"
                    data-button-type="brand"
                    data-text-size="reg"
                    data-width="full">
                </div>

                <div class="button-container"
                    data-url="outlet.html"
                    data-text="Outlet"
                    data-button-type="red"
                    data-text-size="lrg"
                    data-width="full">
                </div>

                <div class="button-container"
                    data-url="sale.html"
                    data-text="Sale"
                    data-button-type="red"
                    data-text-size="lrg"
                    data-width="full">
                </div>

                <div class="button-container"
                    data-url="form.html"
                    data-text="Request a Brochure"
                    data-button-type="brand"
                    data-text-size="reg"
                    data-width="full">
                </div>

                <div class="button-container"
                    data-url="trade-register.html"
                    data-text="Register to become a trade client"
                    data-button-type="brand"
                    data-text-size="reg"
                    data-width="full">
                </div>

                <div class="button-container"
                    data-url="testimonals.html"
                    data-text="Testimonials"
                    data-button-type="light"
                    data-text-size="reg"
                    data-width="full">
                </div>

                <div class="button-container"
                    data-url="customer-service.html"
                    data-text="Customer Service"
                    data-button-type="light"
                    data-text-size="reg"
                    data-width="full">
                </div>
            </nav>
        `;
    }

    init() {
        const buttonContainers = document.querySelectorAll('.button-container');
        buttonContainers.forEach(container => {
            const button = new Button(container);
            container.innerHTML = button.render();
        });
    }
} 