// Image Optimization and Lazy Loading
class ImageOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.setupLazyLoading();
        this.optimizeImages();
        this.setupWebPSupport();
    }

    // Lazy Loading Implementation
    setupLazyLoading() {
        // Check if Intersection Observer is supported
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        this.loadImage(img);
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });

            // Observe all images with data-src attribute
            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        } else {
            // Fallback for browsers without Intersection Observer
            this.loadAllImages();
        }
    }

    loadImage(img) {
        // Create a new image element to preload
        const imageLoader = new Image();
        
        imageLoader.onload = () => {
            // Add fade-in animation
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
            
            // Set the actual source
            img.src = img.dataset.src;
            
            // Remove data-src attribute
            img.removeAttribute('data-src');
            
            // Fade in the image
            setTimeout(() => {
                img.style.opacity = '1';
            }, 10);
            
            // Add loaded class for styling
            img.classList.add('loaded');
        };

        imageLoader.onerror = () => {
            // Handle error - show placeholder or fallback image
            img.src = this.getPlaceholderImage();
            img.classList.add('error');
        };

        // Start loading
        imageLoader.src = img.dataset.src;
    }

    loadAllImages() {
        // Fallback: load all images immediately
        document.querySelectorAll('img[data-src]').forEach(img => {
            this.loadImage(img);
        });
    }

    // WebP Support Detection and Implementation
    setupWebPSupport() {
        this.checkWebPSupport().then(supported => {
            if (supported) {
                document.documentElement.classList.add('webp-supported');
                this.convertToWebP();
            } else {
                document.documentElement.classList.add('webp-not-supported');
            }
        });
    }

    checkWebPSupport() {
        return new Promise(resolve => {
            const webP = new Image();
            webP.onload = webP.onerror = () => {
                resolve(webP.height === 2);
            };
            webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
        });
    }

    convertToWebP() {
        // Convert image sources to WebP if supported
        document.querySelectorAll('img[data-webp]').forEach(img => {
            if (img.dataset.webp) {
                img.dataset.src = img.dataset.webp;
            }
        });
    }

    // Image Compression and Optimization
    optimizeImages() {
        // Add loading placeholder for images
        document.querySelectorAll('img[data-src]').forEach(img => {
            if (!img.src || img.src === '') {
                img.src = this.getPlaceholderImage();
                img.classList.add('loading');
            }
        });
    }

    getPlaceholderImage() {
        // Generate a simple placeholder image (1x1 transparent pixel)
        return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMSIgaGVpZ2h0PSIxIiB2aWV3Qm94PSIwIDAgMSAxIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9InJnYmEoMjAsIDIzLCAyOCwgMC41KSIvPjwvc3ZnPg==';
    }

    // Progressive Image Loading
    loadProgressively(img, sizes = ['small', 'medium', 'large']) {
        const baseSrc = img.dataset.src;
        let currentSize = 0;

        const loadNextSize = () => {
            if (currentSize < sizes.length) {
                const size = sizes[currentSize];
                const src = baseSrc.replace(/\.(jpg|jpeg|png|webp)$/i, `-${size}.$1`);
                
                const tempImg = new Image();
                tempImg.onload = () => {
                    img.src = src;
                    currentSize++;
                    if (currentSize < sizes.length) {
                        setTimeout(loadNextSize, 100);
                    }
                };
                tempImg.src = src;
            }
        };

        loadNextSize();
    }

    // Responsive Images
    setupResponsiveImages() {
        document.querySelectorAll('img[data-responsive]').forEach(img => {
            const breakpoints = JSON.parse(img.dataset.responsive);
            const currentWidth = window.innerWidth;
            
            let selectedSrc = img.dataset.src;
            
            Object.keys(breakpoints).forEach(breakpoint => {
                if (currentWidth >= parseInt(breakpoint)) {
                    selectedSrc = breakpoints[breakpoint];
                }
            });
            
            img.dataset.src = selectedSrc;
        });
    }

    // Image Error Handling
    handleImageErrors() {
        document.addEventListener('error', (e) => {
            if (e.target.tagName === 'IMG') {
                const img = e.target;
                
                // Try fallback image
                if (img.dataset.fallback && img.src !== img.dataset.fallback) {
                    img.src = img.dataset.fallback;
                } else {
                    // Show placeholder
                    img.src = this.getPlaceholderImage();
                    img.classList.add('image-error');
                }
            }
        }, true);
    }

    // Preload Critical Images
    preloadCriticalImages() {
        const criticalImages = document.querySelectorAll('img[data-critical]');
        
        criticalImages.forEach(img => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = img.dataset.src || img.src;
            document.head.appendChild(link);
        });
    }
}

// CSS for image loading states
const imageStyles = `
    img[data-src] {
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading 1.5s infinite;
    }
    
    img.loading {
        filter: blur(5px);
        transition: filter 0.3s ease;
    }
    
    img.loaded {
        filter: blur(0);
    }
    
    img.error {
        background: #f5f5f5;
        color: #999;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
    }
    
    img.error::after {
        content: "Image not available";
    }
    
    @keyframes loading {
        0% { background-position: 200% 0; }
        100% { background-position: -200% 0; }
    }
    
    /* WebP support styles */
    .webp-supported img[data-webp] {
        /* Styles for WebP supported browsers */
    }
    
    .webp-not-supported img[data-webp] {
        /* Fallback styles for browsers without WebP support */
    }
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = imageStyles;
document.head.appendChild(styleSheet);

// Initialize Image Optimizer
document.addEventListener('DOMContentLoaded', () => {
    window.imageOptimizer = new ImageOptimizer();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ImageOptimizer;
}