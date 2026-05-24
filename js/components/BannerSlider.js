export default class BannerSlider {
    constructor() {
        this.currentSlide = 0;
        this.autoplayInterval = null;
        this.handleSlideChange = this.handleSlideChange.bind(this);
        this.handleDotClick = this.handleDotClick.bind(this);
        this.startAutoplay = this.startAutoplay.bind(this);
        this.stopAutoplay = this.stopAutoplay.bind(this);
    }

    render() {
        return `
            <section class="banner-slider">
                <div class="slider-container">
                    <div class="slider-track">
                        <!-- Slider Images -->
                        <div class="slide"><a href="yin-yang-gallery.html"><img src="images/slider-images/home-page/yin-yang-collection.jpg" alt="Yin Yang Collection" loading="lazy"></a></div>
                        <div class="slide"><a href="sale.html"><img src="images/slider-images/home-page/sale.jpg" alt="Sale" loading="lazy"></a></div>
                        <div class="slide"><a href="funkiental-gallery.html"><img src="images/slider-images/home-page/funkiental-collection.jpg" alt="Funkiental Collection" loading="lazy"></a></div>
                        <div class="slide"><a href="new-shipment.html"><img src="images/slider-images/home-page/new-shipment.jpg" alt="New Shipment" loading="lazy"></a></div>
                        <div class="slide"><a href="outlet.html"><img src="images/slider-images/home-page/qd-design-outlet.jpg" alt="QD Design Outlet" loading="lazy"></a></div>
                        <div class="slide"><a href="funkiental-gallery.html"><img src="images/slider-images/home-page/featured-funkiental.jpg" alt="Featured Funkiental" loading="lazy"></a></div>
                        <div class="slide"><a href="colour-revival-gallery.html"><img src="images/slider-images/home-page/colour-revival.jpg" alt="Colour Revival" loading="lazy"></a></div>
                        <div class="slide"><a href="funkiental-gallery.html"><img src="images/slider-images/home-page/funkiental-collection-2.jpg" alt="Funkiental Collection" loading="lazy"></a></div>
                        <div class="slide"><a href="yin-yang.html"><img src="images/slider-images/home-page/yin-yang-collection-2.jpg" alt="Yin Yang Collection" loading="lazy"></a></div>
                        <div class="slide"><a href="antiques.html"><img src="images/slider-images/home-page/antiques.jpg" alt="Antiques" loading="lazy"></a></div>
                        <div class="slide"><a href="form.html"><img src="images/slider-images/home-page/register-for-updates-offers-and-promotions.jpg" alt="Register for Updates, Offers & Promotions!" loading="lazy"></a></div>
                    </div>
                    <!-- Slider Navigation -->
                    <button class="slider-nav prev" aria-label="Previous slide">❮</button>
                    <button class="slider-nav next" aria-label="Next slide">❯</button>
                    <div class="slider-dots"></div>
                </div>
            </section>
        `;
    }

    init() {
        const sliderTrack = document.querySelector('.slider-track');
        const slides = document.querySelectorAll('.slide');
        const prevButton = document.querySelector('.slider-nav.prev');
        const nextButton = document.querySelector('.slider-nav.next');
        const dotsContainer = document.querySelector('.slider-dots');

        // Create dots
        slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.addEventListener('click', () => this.handleDotClick(index));
            dotsContainer.appendChild(dot);
        });

        // Add event listeners
        prevButton.addEventListener('click', () => this.handleSlideChange('prev'));
        nextButton.addEventListener('click', () => this.handleSlideChange('next'));
        
        // Hover events for autoplay
        const sliderContainer = document.querySelector('.slider-container');
        sliderContainer.addEventListener('mouseenter', this.stopAutoplay);
        sliderContainer.addEventListener('mouseleave', this.startAutoplay);

        // Initialize first slide
        this.updateSlide();
        this.startAutoplay();
    }

    handleSlideChange(direction) {
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;

        if (direction === 'next') {
            this.currentSlide = (this.currentSlide + 1) % totalSlides;
        } else {
            this.currentSlide = (this.currentSlide - 1 + totalSlides) % totalSlides;
        }

        this.updateSlide();
    }

    handleDotClick(index) {
        this.currentSlide = index;
        this.updateSlide();
    }

    updateSlide() {
        const sliderTrack = document.querySelector('.slider-track');
        const dots = document.querySelectorAll('.slider-dot');
        
        // Update slide position
        sliderTrack.style.transform = `translateX(-${this.currentSlide * 100}%)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
    }

    startAutoplay() {
        if (!this.autoplayInterval) {
            this.autoplayInterval = setInterval(() => {
                this.handleSlideChange('next');
            }, 5000); // Change slide every 5 seconds
        }
    }

    stopAutoplay() {
        if (this.autoplayInterval) {
            clearInterval(this.autoplayInterval);
            this.autoplayInterval = null;
        }
    }
} 