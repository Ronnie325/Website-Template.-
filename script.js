// ==================== //
// STATE MANAGEMENT
// ==================== //

const state = {
    cart: [],
    products: [
        {
            id: 1,
            name: 'Premium Noise-Cancelling Headphones',
            category: 'Electronica',
            price: 249.99,
            icon: '🎧',
            badge: 'new',
            rating: 5,
            reviews: 127
        },
        {
            id: 2,
            name: 'Luxe Smartwatch Serie 5',
            category: 'Accessoires',
            price: 349.99,
            originalPrice: 499.99,
            icon: '⌚',
            badge: 'sale',
            rating: 4,
            reviews: 89
        },
        {
            id: 3,
            name: 'Performance Running Schoenen',
            category: 'Sport',
            price: 129.99,
            icon: '👟',
            rating: 5,
            reviews: 203
        },
        {
            id: 4,
            name: 'Professionele Mirrorless Camera',
            category: 'Electronica',
            price: 1299.99,
            icon: '📷',
            badge: 'popular',
            rating: 5,
            reviews: 156
        },
        {
            id: 5,
            name: 'Leren Designer Rugzak',
            category: 'Mode',
            price: 149.99,
            originalPrice: 199.99,
            icon: '💼',
            badge: 'sale',
            rating: 4,
            reviews: 64
        },
        {
            id: 6,
            name: 'Organic Skincare Set',
            category: 'Beauty',
            price: 79.99,
            icon: '🌿',
            rating: 5,
            reviews: 241
        }
    ]
};

// ==================== //
// DOM ELEMENTS
// ==================== //

const elements = {
    searchToggle: document.getElementById('search-toggle'),
    searchOverlay: document.getElementById('search-overlay'),
    searchClose: document.getElementById('search-close'),
    searchInput: document.getElementById('search-input'),
    
    cartToggle: document.getElementById('cart-toggle'),
    cartSidebar: document.getElementById('cart-sidebar'),
    cartClose: document.getElementById('cart-close'),
    cartOverlay: document.getElementById('cart-overlay'),
    cartItems: document.getElementById('cart-items'),
    cartCount: document.querySelector('.cart-count'),
    cartTotalAmount: document.querySelector('.cart-total-amount'),
    
    mobileMenuToggle: document.getElementById('mobile-menu-toggle'),
    productsGrid: document.getElementById('products-grid'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    navLinks: document.querySelectorAll('.nav-link')
};

// ==================== //
// INITIALIZATION
// ==================== //

function init() {
    renderProducts();
    setupEventListeners();
    updateCartUI();
    setupScrollEffects();
}

// ==================== //
// EVENT LISTENERS
// ==================== //

function setupEventListeners() {
    // Search overlay
    elements.searchToggle?.addEventListener('click', toggleSearch);
    elements.searchClose?.addEventListener('click', toggleSearch);
    
    // Cart sidebar
    elements.cartToggle?.addEventListener('click', toggleCart);
    elements.cartClose?.addEventListener('click', toggleCart);
    elements.cartOverlay?.addEventListener('click', toggleCart);
    
    // Filter buttons
    elements.filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    
    // Smooth scroll for nav links
    elements.navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
    
    // ESC key to close overlays
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllOverlays();
        }
    });
}

// ==================== //
// SEARCH FUNCTIONALITY
// ==================== //

function toggleSearch() {
    elements.searchOverlay?.classList.toggle('active');
    if (elements.searchOverlay?.classList.contains('active')) {
        elements.searchInput?.focus();
    }
}

// ==================== //
// CART FUNCTIONALITY
// ==================== //

function toggleCart() {
    elements.cartSidebar?.classList.toggle('active');
    elements.cartOverlay?.classList.toggle('active');
}

function addToCart(productId) {
    const product = state.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    showNotification(`${product.name} toegevoegd aan winkelwagen!`);
    
    // Animate cart button
    elements.cartToggle?.classList.add('bounce');
    setTimeout(() => elements.cartToggle?.classList.remove('bounce'), 500);
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartQuantity(productId, change) {
    const item = state.cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
}

function updateCartUI() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Update cart count
    if (elements.cartCount) {
        elements.cartCount.textContent = totalItems;
        elements.cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    // Update total price
    if (elements.cartTotalAmount) {
        elements.cartTotalAmount.textContent = `€${totalPrice.toFixed(2)}`;
    }
    
    // Render cart items
    renderCartItems();
}

function renderCartItems() {
    if (!elements.cartItems) return;
    
    if (state.cart.length === 0) {
        elements.cartItems.innerHTML = `
            <div class="cart-empty">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <p>Je winkelwagen is leeg</p>
            </div>
        `;
        return;
    }
    
    elements.cartItems.innerHTML = state.cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <div class="cart-item-icon">${item.icon}</div>
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">€${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-controls">
                <button class="cart-qty-btn" onclick="updateCartQuantity(${item.id}, -1)">−</button>
                <span class="cart-qty">${item.quantity}</span>
                <button class="cart-qty-btn" onclick="updateCartQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
        </div>
    `).join('');
}

// ==================== //
// PRODUCTS RENDERING
// ==================== //

function renderProducts(filter = 'all') {
    if (!elements.productsGrid) return;
    
    let filteredProducts = state.products;
    
    if (filter !== 'all') {
        filteredProducts = state.products.filter(product => {
            if (filter === 'new') return product.badge === 'new';
            if (filter === 'sale') return product.badge === 'sale';
            if (filter === 'popular') return product.badge === 'popular';
            return true;
        });
    }
    
    elements.productsGrid.innerHTML = filteredProducts.map(product => {
        const stars = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
        const badge = product.badge ? `<div class="product-badge badge-${product.badge}">${getBadgeText(product.badge)}</div>` : '';
        const originalPrice = product.originalPrice ? `<span class="price-original">€${product.originalPrice.toFixed(2)}</span>` : '';
        
        return `
            <div class="product-card" data-product-id="${product.id}">
                ${badge}
                <div class="product-image">
                    <div class="product-placeholder">${product.icon}</div>
                    <div class="product-overlay">
                        <button class="quick-view-btn">Snel Bekijken</button>
                    </div>
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">
                        <span class="stars">${stars}</span>
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-price">
                        <span class="price-current">€${product.price.toFixed(2)}</span>
                        ${originalPrice}
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <span>Toevoegen aan Winkelwagen</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function getBadgeText(badge) {
    const badges = {
        'new': 'Nieuw',
        'sale': '-30%',
        'popular': 'Populair'
    };
    return badges[badge] || '';
}

// ==================== //
// FILTER FUNCTIONALITY
// ==================== //

function handleFilter(e) {
    const filter = e.target.dataset.filter;
    
    // Update active state
    elements.filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Render filtered products
    renderProducts(filter);
}

// ==================== //
// NAVIGATION
// ==================== //

function handleNavClick(e) {
    const href = e.target.getAttribute('href');
    
    if (href && href.startsWith('#')) {
        e.preventDefault();
        
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Update active nav link
            elements.navLinks.forEach(link => link.classList.remove('active'));
            e.target.classList.add('active');
        }
    }
}

// ==================== //
// SCROLL EFFECTS
// ==================== //

function setupScrollEffects() {
    const header = document.getElementById('main-header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
        
        // Hide header on scroll down, show on scroll up
        if (currentScroll > lastScroll && currentScroll > 500) {
            header?.style.setProperty('transform', 'translateY(-100%)');
        } else {
            header?.style.setProperty('transform', 'translateY(0)');
        }
        
        lastScroll = currentScroll;
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in animation
    document.querySelectorAll('.category-card, .product-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ==================== //
// UTILITIES
// ==================== //

function closeAllOverlays() {
    elements.searchOverlay?.classList.remove('active');
    elements.cartSidebar?.classList.remove('active');
    elements.cartOverlay?.classList.remove('active');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        background: linear-gradient(135deg, hsl(260, 85%, 58%), hsl(260, 85%, 48%));
        color: white;
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .cart-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: var(--bg-card);
        border: 1px solid var(--border-color);
        border-radius: 12px;
        margin-bottom: 0.75rem;
    }
    
    .cart-item-image {
        width: 60px;
        height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--bg-elevated);
        border-radius: 8px;
    }
    
    .cart-item-icon {
        font-size: 2rem;
    }
    
    .cart-item-details {
        flex: 1;
    }
    
    .cart-item-name {
        font-size: 0.95rem;
        font-weight: 600;
        margin-bottom: 0.25rem;
    }
    
    .cart-item-price {
        font-size: 0.9rem;
        color: var(--text-muted);
    }
    
    .cart-item-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: var(--bg-elevated);
        border-radius: 8px;
        padding: 0.25rem;
    }
    
    .cart-qty-btn {
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--bg-card);
        border-radius: 6px;
        color: var(--text-primary);
        font-weight: 700;
        transition: var(--transition-fast);
    }
    
    .cart-qty-btn:hover {
        background: var(--primary);
        color: white;
    }
    
    .cart-qty {
        min-width: 24px;
        text-align: center;
        font-weight: 600;
    }
    
    .cart-item-remove {
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-muted);
        background: var(--bg-elevated);
        border-radius: 8px;
        font-size: 1.2rem;
        transition: var(--transition-fast);
    }
    
    .cart-item-remove:hover {
        color: var(--secondary);
        background: rgba(244, 63, 94, 0.1);
    }
    
    .bounce {
        animation: bounce 0.5s ease;
    }
    
    @keyframes bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
`;
document.head.appendChild(style);

// ==================== //
// START APPLICATION
// ==================== //

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
