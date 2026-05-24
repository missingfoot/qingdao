export default class Button {
    constructor(element) {
        // Get configuration from data attributes
        this.config = {
            url: element.dataset.url,
            text: element.dataset.text,
            type: element.dataset.buttonType || 'light',    // light, brand, red
            size: element.dataset.textSize || 'reg',        // reg, lrg
            width: element.dataset.width || 'full'          // full, fit
        };
    }

    render() {
        const buttonTypes = {
            light: 'btn-light',
            brand: 'btn-brand',
            red: 'btn-red'
        };

        const textSizes = {
            reg: 'btn-txt-reg',
            lrg: 'btn-txt-lrg'
        };

        const widthClasses = {
            full: 'btn-full',
            fit: 'btn-fit'
        };

        return `
            <a href="${this.config.url}" class="btn ${widthClasses[this.config.width]} btn-lg ${buttonTypes[this.config.type]}">
                <span class="${textSizes[this.config.size]}">${this.config.text}</span>
            </a>
        `;
    }
} 