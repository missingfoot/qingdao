/**
 * Modern Scripts - Main JavaScript file for QD Design website
 * Contains all interactive functionality including slider, modals, and other UI components
 */

// =============================================================================
// Image Slider Component
// =============================================================================

class Slider {
    /**
     * Creates an image slider with transition effects
     * @param {HTMLElement} element - The slider container element
     * @param {Object} options - Configuration options for the slider
     */
    constructor(element, options = {}) {
        this.slider = element;
        this.track = element.querySelector('.slider-track');
        this.slides = Array.from(this.track.children);
        this.currentSlide = 0;
        this.isTransitioning = false;

        // Navigation elements
        this.prevButton = element.querySelector('.slider-nav.prev');
        this.nextButton = element.querySelector('.slider-nav.next');
        this.dotsContainer = element.querySelector('.slider-dots');

        // Default options
        this.options = {
            autoPlay: true,
            delay: 3000,
            transitionDuration: 1000,
            pauseOnHover: true,
            ...options
        };

        this.init();
    }

    /**
     * Initialize the slider
     * Sets up initial state and event listeners
     */
    init() {
        // Set initial position
        this.track.style.transform = 'translateX(0)';
        
        // Clone first slide and append to end for infinite loop
        const firstSlideClone = this.slides[0].cloneNode(true);
        this.track.appendChild(firstSlideClone);
        
        // Create pagination dots
        this.createDots();
        this.updateDots();

        // Add event listeners
        if (this.options.pauseOnHover) {
            this.slider.addEventListener('mouseenter', () => this.pause());
            this.slider.addEventListener('mouseleave', () => this.play());
        }

        // Navigation button listeners
        if (this.prevButton && this.nextButton) {
            this.prevButton.addEventListener('click', () => {
                this.pause();
                this.prevSlide();
            });
            this.nextButton.addEventListener('click', () => {
                this.pause();
                this.nextSlide();
            });
        }

        // Start autoplay if enabled
        if (this.options.autoPlay) {
            this.play();
        }

        // Add transition end listener
        this.track.addEventListener('transitionend', () => {
            this.isTransitioning = false;
            if (this.currentSlide === this.slides.length) {
                this.track.style.transition = 'none';
                this.currentSlide = 0;
                this.track.style.transform = `translateX(0)`;
                // Force reflow
                this.track.offsetHeight;
                this.track.style.transition = '';
                this.updateDots();
            }
        });
    }

    /**
     * Create pagination dots
     */
    createDots() {
        if (!this.dotsContainer) return;
        
        this.slides.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'slider-dot';
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.addEventListener('click', () => {
                this.pause();
                this.goToSlide(index);
            });
            this.dotsContainer.appendChild(dot);
        });
    }

    /**
     * Update active state of pagination dots
     */
    updateDots() {
        if (!this.dotsContainer) return;

        const dots = this.dotsContainer.children;
        Array.from(dots).forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
    }

    /**
     * Navigate to a specific slide
     * @param {number} index - The index of the target slide
     */
    goToSlide(index) {
        if (this.isTransitioning) return;
        this.isTransitioning = true;
        this.currentSlide = index;
        this.track.style.transition = `transform ${this.options.transitionDuration}ms ease-in-out`;
        this.track.style.transform = `translateX(-${index * 100}%)`;
        this.updateDots();
    }

    /**
     * Move to the previous slide
     */
    prevSlide() {
        const targetSlide = this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
        this.goToSlide(targetSlide);
    }

    /**
     * Move to the next slide
     */
    nextSlide() {
        this.goToSlide(this.currentSlide + 1);
    }

    /**
     * Start the automatic slideshow
     */
    play() {
        this.interval = setInterval(() => {
            this.nextSlide();
        }, this.options.delay);
    }

    /**
     * Pause the automatic slideshow
     */
    pause() {
        clearInterval(this.interval);
    }
}

// =============================================================================
// Modal Component
// =============================================================================

/**
 * Modal functionality for popups and dialogs
 * Currently used for Search Help
 */
class Modal {
    /**
     * Initialize a new modal
     * @param {string} modalId - The ID of the modal element
     * @param {string} triggerSelector - The selector for the element that triggers the modal
     */
    constructor(modalId, triggerSelector) {
        this.modal = document.getElementById(modalId);
        this.trigger = document.querySelector(triggerSelector);
        this.closeButton = this.modal.querySelector('.modal-close');
        this.isOpen = false;

        this.init();
    }

    /**
     * Initialize modal event listeners and setup
     */
    init() {
        // Bind event listeners
        this.trigger.addEventListener('click', (e) => {
            e.preventDefault();
            this.open();
        });

        this.closeButton.addEventListener('click', () => this.close());

        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) this.close();
        });
    }

    /**
     * Open the modal
     */
    open() {
        this.modal.classList.add('show');
        this.isOpen = true;
    }

    /**
     * Close the modal
     */
    close() {
        this.modal.classList.remove('show');
        this.isOpen = false;
    }
}

// =============================================================================
// Initialize Components
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Banner slider is handled by BannerSlider component in app.js

    // Search help modal is handled by SearchHelpModal component in app.js

    // Mobile Menu Functionality
    const mobileMenuButton = document.querySelector('.mobile-only-nav .menu-button');
    const mobileNavModal = document.querySelector('.mobile-nav-modal');
    const mobileNavClose = mobileNavModal.querySelector('.modal-close');

    function toggleMobileMenu() {
        mobileNavModal.style.display = mobileNavModal.style.display === 'block' ? 'none' : 'block';
        document.body.style.overflow = mobileNavModal.style.display === 'block' ? 'hidden' : '';
        mobileMenuButton.classList.toggle('active');
    }

    mobileMenuButton.addEventListener('click', toggleMobileMenu);
    mobileNavClose.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking outside
    mobileNavModal.addEventListener('click', (e) => {
        if (e.target === mobileNavModal) {
            toggleMobileMenu();
        }
    });

    // Handle mobile submenu toggles
    const mobileNavLinks = mobileNavModal.querySelectorAll('a');
    mobileNavLinks.forEach(link => {
        const parentLi = link.parentElement;
        if (parentLi.querySelector('ul')) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 860) {
                    e.preventDefault();
                    const submenu = parentLi.querySelector('ul');
                    submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
                }
            });
        }
    });
}); 