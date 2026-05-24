import CollectionCard from './CollectionCard.js';

export default class CollectionsGrid {
    constructor() {
        this.collections = [
            {
                className: 'funkiental',
                link: 'funkiental.html',
                image: 'images/funky.jpg',
                title: 'Funkiental',
                description: 'Fab, Fun and Funky! Classic lines with strong colour and nostalgic references - innovative use of High Voltage colour combinations bring a vintage style bang up to date.'
            },
            {
                className: 'yin-yang',
                link: 'yin-yang.html',
                image: 'images/yy.jpg',
                title: 'Yin Yang & Concept',
                description: 'Stylish and contemporary Oriental furniture ideal for residential, boutique hotels, serviced apartments and show houses.'
            },
            {
                className: 'colour-revival',
                link: 'colour-revival-gallery.html',
                image: 'images/cr.jpg',
                title: 'Colour Revival',
                description: 'Antique Cabinets that gain an exciting new future through the use of colour and complementary design'
            },
            {
                className: 'antiques',
                link: 'antiques.html',
                image: 'images/an.jpg',
                title: 'Antiques',
                description: 'Genuine restored Antiques, all unique, interesting and beautiful... currently in stock.'
            },
            {
                className: 'colour-blast',
                link: 'colour-blast.html',
                image: 'images/cbicon.jpg',
                title: 'Colour Blast',
                description: "We're thinking outside the box at QD Design, our flag ship Yin Yang Collection is available in vibrant colours, an example of just how adventurous we can be!"
            },
            {
                className: 'accessories',
                link: 'antiques-accessories.html',
                image: 'images/ac.jpg',
                title: 'Accessories',
                description: 'Our wide selection of timeless pieces and small objects, unusual, beautiful, exciting. Eccentric examples of style, ingenuity and Chinese originality in everyday life.'
            }
        ];
    }

    render() {
        return `
            <section class="collections-grid">
                ${this.collections.map(collection => {
                    const card = new CollectionCard(collection);
                    return card.render();
                }).join('')}
            </section>
        `;
    }
} 