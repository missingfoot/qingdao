export default class ProductsList {
    render() {
        return `
            <div class="products-list">
                <h3>Our Products</h3>
                <ul>
                    <li><a href="antiques.html">Antique - Furniture & Art</a></li>
                    <li><a href="funkiental.html">Funkiental Collection</a></li>
                    <li><a href="mantra-gallery.html">Mantra Collection</a></li>
                    <li><a href="qd-designs.html">QD Design - Furniture & Art</a></li>
                    <li><a href="colour-blast.html">Yin Yang - Colour Blast</a></li>
                    <li><a href="yin-yang.html">Yin Yang Collection</a></li>
                    <li><a href="yin-yang-options.html">Yin Yang Options</a></li>
                    <li><a href="whats-new.html">What's New</a></li>
                </ul>
                <div id="brochure">
                    <a href="form.html" class="brochure-link">
                        <img src="images/brochurebutton.jpg" width="134" height="210" alt="Request a Brochure ... Today!" />
                        <h4>Request a Brochure</h4>
                    </a>
                </div>
            </div>
        `;
    }
} 