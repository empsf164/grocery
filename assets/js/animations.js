/**
 * GSAP Animations Wrapper Script
 * Antigravity Online Grocery Store eCommerce Template
 * Implements smooth entrance and hover animation choreography.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check if GSAP is loaded
    if (typeof gsap !== 'undefined') {
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }
        initGsapAnimations();
    }
});

function initGsapAnimations() {
    // 1. Entrance Fade-Up reveals for structural sections
    gsap.utils.toArray('.gsap-reveal').forEach((elem) => {
        gsap.fromTo(elem, 
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // 2. Stagger reveal for product cards
    const productGrids = document.querySelectorAll('.product-grid');
    productGrids.forEach(grid => {
        if (grid.id === 'shop-catalog-grid') {
            // For the main shop page catalog grid, reveal the entire container at once.
            // This prevents conflicts with the catalog filters and guarantees card visibility.
            gsap.fromTo(grid, 
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    ease: 'power2.out'
                }
            );
        } else {
            // For other featured grids, use staggered scroll reveals
            const cards = grid.querySelectorAll('.product-card');
            if (cards.length > 0) {
                // If it is on the homepage layouts, trigger immediately on load
                // to prevent any viewport calculation issues due to lazy-loaded images.
                if (grid.closest('#organic-market-layout') || grid.closest('#express-delivery-layout')) {
                    gsap.fromTo(cards, 
                        { opacity: 0, y: 40 },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.6,
                            stagger: 0.08,
                            ease: 'power1.out'
                        }
                    );
                } else {
                    const gridTop = grid.getBoundingClientRect().top;
                    if (gridTop < window.innerHeight) {
                        gsap.fromTo(cards, 
                            { opacity: 0, y: 40 },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.6,
                                stagger: 0.08,
                                ease: 'power1.out'
                            }
                        );
                    } else {
                        gsap.fromTo(cards, 
                            { opacity: 0, y: 40 },
                            {
                                opacity: 1,
                                y: 0,
                                duration: 0.6,
                                stagger: 0.08,
                                ease: 'power1.out',
                                scrollTrigger: {
                                    trigger: grid,
                                    start: 'top 85%',
                                    toggleActions: 'play none none none'
                                }
                            }
                        );
                    }
                }
            }
        }
    });

    // 3. Stagger reveal for category circles
    const categoryContainers = document.querySelectorAll('.categories-stagger-container');
    categoryContainers.forEach(container => {
        const cards = container.querySelectorAll('.category-card');
        if (cards.length > 0) {
            // Categories are at the top of the page, animate immediately on load
            gsap.fromTo(cards, 
                { opacity: 0, scale: 0.85 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    stagger: 0.08,
                    ease: 'back.out(1.7)'
                }
            );
        }
    });

    // 4. Subtle Counters on facts/about pages
    const counters = document.querySelectorAll('.counter-number');
    counters.forEach(counter => {
        const targetVal = parseInt(counter.getAttribute('data-target') || '0', 10);
        const format = counter.getAttribute('data-format') || 'number'; // number, percent, plus
        
        const countObj = { val: 0 };
        gsap.to(countObj, {
            val: targetVal,
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: counter,
                start: 'top 90%'
            },
            onUpdate: () => {
                let displayVal = Math.floor(countObj.val);
                if (format === 'percent') {
                    counter.innerText = displayVal + '%';
                } else if (format === 'plus') {
                    counter.innerText = displayVal + '+';
                } else {
                    counter.innerText = displayVal;
                }
            }
        });
    });

    // 5. Dynamic Homepage Layout Switcher (Organic vs Express)
    const layoutSwitcher = document.getElementById('homepage-layout-switch');
    if (layoutSwitcher) {
        const organicLayout = document.getElementById('organic-market-layout');
        const expressLayout = document.getElementById('express-delivery-layout');
        
        const btnOrganic = document.getElementById('switch-organic-btn');
        const btnExpress = document.getElementById('switch-express-btn');
        
        if (organicLayout && expressLayout && btnOrganic && btnExpress) {
            btnOrganic.addEventListener('click', (e) => {
                e.preventDefault();
                if (btnOrganic.classList.contains('active')) return;
                
                btnExpress.classList.remove('active');
                btnOrganic.classList.add('active');
                
                // GSAP Crossfade Out Express, In Organic
                gsap.to(expressLayout, {
                    opacity: 0,
                    y: 20,
                    duration: 0.4,
                    onComplete: () => {
                        expressLayout.classList.add('d-none');
                        organicLayout.classList.remove('d-none');
                        gsap.fromTo(organicLayout, 
                            { opacity: 0, y: -20 },
                            { opacity: 1, y: 0, duration: 0.4 }
                        );
                        // Refresh ScrollTrigger so indices align
                        if (typeof ScrollTrigger !== 'undefined') {
                            ScrollTrigger.refresh();
                        }
                    }
                });
            });

            btnExpress.addEventListener('click', (e) => {
                e.preventDefault();
                if (btnExpress.classList.contains('active')) return;
                
                btnOrganic.classList.remove('active');
                btnExpress.classList.add('active');
                
                // GSAP Crossfade Out Organic, In Express
                gsap.to(organicLayout, {
                    opacity: 0,
                    y: 20,
                    duration: 0.4,
                    onComplete: () => {
                        organicLayout.classList.add('d-none');
                        expressLayout.classList.remove('d-none');
                        gsap.fromTo(expressLayout, 
                            { opacity: 0, y: -20 },
                            { opacity: 1, y: 0, duration: 0.4 }
                        );
                        if (typeof ScrollTrigger !== 'undefined') {
                            ScrollTrigger.refresh();
                        }
                    }
                });
            });
        }
    }
}
