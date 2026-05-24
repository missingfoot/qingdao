export default class CollectionCard {
    constructor(data) {
        this.data = data;
    }

    render() {
        return `
            <article class="collection-card ${this.data.className}">
                <a href="${this.data.link}">
                    <img src="${this.data.image}" alt="${this.data.title}" width="175" height="284" loading="lazy">
                    <div class="description">
                        ${this.data.description}
                    </div>
                </a>
            </article>
        `;
    }
} 