export default class SocialLinks {
    constructor() {
        this.socialLinks = [
            {
                url: 'https://twitter.com/QingDaoLtd',
                icon: 'images/tw-icon.png',
                text: 'Twitter'
            },
            {
                url: 'https://www.facebook.com/pages/Qing-Dao-QD-Design/282806100471',
                icon: 'images/fb-icon.png',
                text: 'Facebook'
            }
        ];
    }

    render() {
        return `
            <div class="social-links">
                ${this.socialLinks.map(link => `
                    <a href="${link.url}" target="_blank" rel="noopener" class="btn btn-full btn-grey btn-sm">
                        <img src="${link.icon}" alt="" class="btn-icon">
                        <span class="btn-txt-sm">${link.text}</span>
                    </a>
                `).join('')}
            </div>
        `;
    }
} 