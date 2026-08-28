/**
 * Core eCommerce Logic
 * Antigravity Online Grocery Store eCommerce Template
 * Implements Cart, Wishlist, Compare, Search, and Interactive Mockups.
 */

// Global State
let cartState = [];
let wishlistState = [];
let compareState = [];

document.addEventListener('DOMContentLoaded', () => {
    loadState();
    updateUIBadges();
    initGlobalListeners();
    initPageSpecifics();
});

// Load state from localStorage
function loadState() {
    try {
        const storedCart = localStorage.getItem('grocery_cart');
        if (storedCart) cartState = JSON.parse(storedCart);
        
        const storedWishlist = localStorage.getItem('grocery_wishlist');
        if (storedWishlist) wishlistState = JSON.parse(storedWishlist);
        
        const storedCompare = localStorage.getItem('grocery_compare');
        if (storedCompare) compareState = JSON.parse(storedCompare);
    } catch (e) {
        console.error('Error loading localStorage state', e);
    }
}

// Save state to localStorage
function saveState(key) {
    if (key === 'cart') localStorage.setItem('grocery_cart', JSON.stringify(cartState));
    if (key === 'wishlist') localStorage.setItem('grocery_wishlist', JSON.stringify(wishlistState));
    if (key === 'compare') localStorage.setItem('grocery_compare', JSON.stringify(compareState));
    updateUIBadges();
}

// Update badges in Header/Navbar
function updateUIBadges() {
    const cartBadges = document.querySelectorAll('.cart-count');
    const wishlistBadges = document.querySelectorAll('.wishlist-count');
    const compareBadges = document.querySelectorAll('.compare-count');
    
    const cartTotalQty = cartState.reduce((sum, item) => sum + item.qty, 0);
    
    cartBadges.forEach(badge => {
        badge.innerText = cartTotalQty;
        badge.style.display = cartTotalQty > 0 ? 'inline-block' : 'none';
    });
    
    wishlistBadges.forEach(badge => {
        badge.innerText = wishlistState.length;
        badge.style.display = wishlistState.length > 0 ? 'inline-block' : 'none';
    });
    
    compareBadges.forEach(badge => {
        if (badge) {
            badge.innerText = compareState.length;
            badge.style.display = compareState.length > 0 ? 'inline-block' : 'none';
        }
    });
}

// Toast System
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `custom-toast ${type === 'error' ? 'error' : ''}`;
    
    const icon = type === 'error' ? 'bi-exclamation-triangle-fill text-danger' : 'bi-check-circle-fill text-success';
    
    toast.innerHTML = `
        <i class="bi ${icon}"></i>
        <div>${message}</div>
    `;
    
    container.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideInLeft 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse forwards';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Global actions
function initGlobalListeners() {
    // Intercept clicks on Add to Cart buttons
    document.addEventListener('click', (e) => {
        const cartBtn = e.target.closest('.btn-add-to-cart') || e.target.closest('.add-to-cart-trigger');
        if (cartBtn) {
            e.preventDefault();
            const id = cartBtn.getAttribute('data-id');
            const name = cartBtn.getAttribute('data-name');
            const price = parseFloat(cartBtn.getAttribute('data-price') || '0');
            const image = cartBtn.getAttribute('data-image');
            
            addToCart(id, name, price, image);
        }
        
        // Intercept wishlist buttons
        const wishlistBtn = e.target.closest('.wishlist-btn-absolute') || e.target.closest('.wishlist-trigger');
        if (wishlistBtn) {
            e.preventDefault();
            const id = wishlistBtn.getAttribute('data-id');
            const name = wishlistBtn.getAttribute('data-name');
            const price = parseFloat(wishlistBtn.getAttribute('data-price') || '0');
            const image = wishlistBtn.getAttribute('data-image');
            
            toggleWishlist(id, name, price, image);
            wishlistBtn.classList.toggle('active');
        }
        
        // Intercept compare buttons
        const compareBtn = e.target.closest('.compare-trigger');
        if (compareBtn) {
            e.preventDefault();
            const id = compareBtn.getAttribute('data-id');
            const name = compareBtn.getAttribute('data-name');
            toggleCompare(id, name);
        }

        // Intercept password toggle buttons
        const togglePwdBtn = e.target.closest('.toggle-password');
        if (togglePwdBtn) {
            e.preventDefault();
            const targetId = togglePwdBtn.getAttribute('data-target');
            const pwdInput = document.getElementById(targetId);
            if (pwdInput) {
                const icon = togglePwdBtn.querySelector('i');
                if (pwdInput.type === 'password') {
                    pwdInput.type = 'text';
                    icon.classList.remove('bi-eye');
                    icon.classList.add('bi-eye-slash');
                } else {
                    pwdInput.type = 'password';
                    icon.classList.remove('bi-eye-slash');
                    icon.classList.add('bi-eye');
                }
            }
        }
    });

    // Sync header sticky state & Back to Top button
    const header = document.querySelector('.header-main');
    
    // Create back-to-top button dynamically
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.innerHTML = '<i class="bi bi-chevron-up"></i>';
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        // Header sticky state
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('sticky');
            } else {
                header.classList.remove('sticky');
            }
        }
        
        // Show/hide back to top button
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // Scroll to top action
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Add Item to Cart
function addToCart(id, name, price, image, qty = 1) {
    const existing = cartState.find(item => item.id === id);
    if (existing) {
        existing.qty += qty;
    } else {
        cartState.push({ id, name, price, image, qty });
    }
    saveState('cart');
    showToast(`Added <strong>${name}</strong> to your shopping cart.`);
    
    // If we are on the cart page, reload details
    if (document.getElementById('cart-page-wrapper')) {
        renderCartPage();
    }
}

// Toggle Wishlist
function toggleWishlist(id, name, price, image) {
    const index = wishlistState.findIndex(item => item.id === id);
    if (index > -1) {
        wishlistState.splice(index, 1);
        saveState('wishlist');
        showToast(`Removed <strong>${name}</strong> from wishlist.`, 'error');
    } else {
        wishlistState.push({ id, name, price, image });
        saveState('wishlist');
        showToast(`Added <strong>${name}</strong> to wishlist.`);
    }
    
    // If we are on the wishlist page, reload
    if (document.getElementById('wishlist-page-wrapper')) {
        renderWishlistPage();
    }
}

// Toggle Compare
function toggleCompare(id, name) {
    const index = compareState.indexOf(id);
    if (index > -1) {
        compareState.splice(index, 1);
        saveState('compare');
        showToast(`Removed <strong>${name}</strong> from comparison.`, 'error');
    } else {
        if (compareState.length >= 4) {
            showToast('You can compare a maximum of 4 items.', 'error');
            return;
        }
        compareState.push(id);
        saveState('compare');
        showToast(`Added <strong>${name}</strong> to product comparison.`);
    }
}

// Initialize individual page dynamics
function initPageSpecifics() {
    // 1. FAQ Accordion search
    const faqSearch = document.getElementById('faq-search-input');
    if (faqSearch) {
        faqSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const items = document.querySelectorAll('.faq-accordion-item');
            
            items.forEach(item => {
                const buttonText = item.querySelector('.faq-accordion-button').innerText.toLowerCase();
                const bodyText = item.querySelector('.accordion-body').innerText.toLowerCase();
                
                if (buttonText.includes(query) || bodyText.includes(query)) {
                    item.classList.remove('d-none');
                } else {
                    item.classList.add('d-none');
                }
            });
        });
    }

    // 2. Rating stars clickable logic
    const ratingSelectors = document.querySelectorAll('.rating-interactive-stars');
    ratingSelectors.forEach(selector => {
        const stars = selector.querySelectorAll('i');
        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                // Clear all
                stars.forEach(s => {
                    s.className = 'bi bi-star text-muted';
                });
                // Highlight up to index
                for (let i = 0; i <= index; i++) {
                    stars[i].className = 'bi bi-star-fill text-warning';
                }
                selector.setAttribute('data-rating', index + 1);
            });
        });
    });

    // 3. Cart Page Initialization
    if (document.getElementById('cart-page-wrapper')) {
        renderCartPage();
    }

    // 4. Wishlist Page Initialization
    if (document.getElementById('wishlist-page-wrapper')) {
        renderWishlistPage();
    }

    // 5. Product detail image switching
    const thumbs = document.querySelectorAll('.product-gallery-thumb');
    const mainImg = document.querySelector('.product-gallery-main img');
    if (thumbs.length > 0 && mainImg) {
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                thumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                mainImg.src = thumb.querySelector('img').src;
            });
        });
    }

    // 6. Shop Catalog Filtering (Client Side Mockup)
    const filterForm = document.getElementById('shop-filters-form');
    if (filterForm) {
        filterForm.addEventListener('change', () => {
            filterShopCatalog();
        });
        
        const priceRange = document.getElementById('filter-price-range');
        const priceVal = document.getElementById('filter-price-val');
        if (priceRange && priceVal) {
            priceRange.addEventListener('input', () => {
                priceVal.innerText = `$${priceRange.value}`;
                filterShopCatalog();
            });
        }
    }

    // 7. Checkout delivery schedule card toggler
    const deliveryCards = document.querySelectorAll('.delivery-schedule-card');
    deliveryCards.forEach(card => {
        card.addEventListener('click', () => {
            deliveryCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            const selectedDate = card.querySelector('.delivery-date').innerText;
            const selectedTime = card.querySelector('.delivery-time').innerText;
            
            const summaryDate = document.getElementById('checkout-summary-delivery-date');
            if (summaryDate) {
                summaryDate.innerText = `${selectedDate} (${selectedTime})`;
            }
        });
    });
}

// Render Cart Page
function renderCartPage() {
    const tableBody = document.querySelector('#cart-table-body');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTax = document.getElementById('cart-tax');
    const cartTotal = document.getElementById('cart-total');
    const emptyState = document.getElementById('cart-empty-state');
    const contentState = document.getElementById('cart-content-state');
    
    if (!tableBody) return;
    
    if (cartState.length === 0) {
        if (emptyState) emptyState.classList.remove('d-none');
        if (contentState) contentState.classList.add('d-none');
        return;
    }
    
    if (emptyState) emptyState.classList.add('d-none');
    if (contentState) contentState.classList.remove('d-none');
    
    tableBody.innerHTML = '';
    let subtotal = 0;
    
    cartState.forEach(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="d-flex align-items-center gap-3">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: contain; background: var(--color-bg); border-radius: var(--radius-sm)">
                    <div>
                        <h6 class="mb-0 text-truncate" style="max-width: 200px;">${item.name}</h6>
                        <small class="text-muted">$${item.price.toFixed(2)} / unit</small>
                    </div>
                </div>
            </td>
            <td>
                <div class="qty-selector">
                    <button class="qty-btn" onclick="updateCartQty('${item.id}', ${item.qty - 1})">-</button>
                    <input type="text" class="qty-input" value="${item.qty}" readonly>
                    <button class="qty-btn" onclick="updateCartQty('${item.id}', ${item.qty + 1})">+</button>
                </div>
            </td>
            <td class="price">$${itemTotal.toFixed(2)}</td>
            <td>
                <button class="btn btn-outline-danger btn-sm border-0" onclick="removeCartItem('${item.id}')" aria-label="Remove item">
                    <i class="bi bi-trash-fill"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
    
    const tax = subtotal * 0.08; // 8% sales tax mock
    const total = subtotal + tax;
    
    if (cartSubtotal) cartSubtotal.innerText = `$${subtotal.toFixed(2)}`;
    if (cartTax) cartTax.innerText = `$${tax.toFixed(2)}`;
    if (cartTotal) cartTotal.innerText = `$${total.toFixed(2)}`;
}

// Update Cart Quantity
window.updateCartQty = function(id, newQty) {
    if (newQty <= 0) {
        removeCartItem(id);
        return;
    }
    const item = cartState.find(i => i.id === id);
    if (item) {
        item.qty = newQty;
        saveState('cart');
        renderCartPage();
    }
};

// Remove Cart Item
window.removeCartItem = function(id) {
    const itemIndex = cartState.findIndex(i => i.id === id);
    if (itemIndex > -1) {
        const name = cartState[itemIndex].name;
        cartState.splice(itemIndex, 1);
        saveState('cart');
        renderCartPage();
        showToast(`Removed <strong>${name}</strong> from cart.`, 'error');
    }
};

// Render Wishlist Page
function renderWishlistPage() {
    const grid = document.querySelector('#wishlist-grid');
    const emptyState = document.getElementById('wishlist-empty-state');
    
    if (!grid) return;
    
    if (wishlistState.length === 0) {
        if (emptyState) emptyState.classList.remove('d-none');
        grid.innerHTML = '';
        return;
    }
    
    if (emptyState) emptyState.classList.add('d-none');
    grid.innerHTML = '';
    
    wishlistState.forEach(item => {
        const cardCol = document.createElement('div');
        cardCol.className = 'col-md-3 col-sm-6';
        cardCol.innerHTML = `
            <div class="product-card">
                <button class="wishlist-btn-absolute active" onclick="toggleWishlist('${item.id}', '${item.name}', ${item.price}, '${item.image}')">
                    <i class="bi bi-heart-fill"></i>
                </button>
                <div class="product-image-wrapper">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="product-info-wrapper">
                    <h5 class="product-title">${item.name}</h5>
                    <div class="product-bottom-bar mt-auto">
                        <div class="product-price-container">
                            <span class="current-price">$${item.price.toFixed(2)}</span>
                        </div>
                        <button class="btn-add-to-cart" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-image="${item.image}">
                            <i class="bi bi-cart-plus-fill"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(cardCol);
    });
}

// Client Side Catalog Filtering Mock
function filterShopCatalog() {
    const cards = document.querySelectorAll('.product-grid .product-card');
    const checkedCategories = Array.from(document.querySelectorAll('input[name="category-filter"]:checked')).map(cb => cb.value);
    const checkedBrands = Array.from(document.querySelectorAll('input[name="brand-filter"]:checked')).map(cb => cb.value);
    const priceLimit = parseFloat(document.getElementById('filter-price-range')?.value || '100');
    
    cards.forEach(card => {
        const category = card.getAttribute('data-category');
        const brand = card.getAttribute('data-brand');
        const price = parseFloat(card.getAttribute('data-price') || '0');
        
        let showCat = checkedCategories.length === 0 || checkedCategories.includes(category);
        let showBrand = checkedBrands.length === 0 || checkedBrands.includes(brand);
        let showPrice = price <= priceLimit;
        
        if (showCat && showBrand && showPrice) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}
