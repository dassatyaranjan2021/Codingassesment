// Bundle Builder Application JavaScript
console.log('====================================');
console.log("Bundle Builder Application Connected");
console.log('====================================');

// Product data structure
const PRODUCTS = {
    '1': {
        id: '1',
        name: 'Wireless Headphones',
        price: 149.99,
        originalPrice: 199.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
        badge: 'Premium'
    },
    '2': {
        id: '2',
        name: 'Smart Watch',
        price: 299.99,
        originalPrice: 399.99,
        image: 'https://images.unsplash.com/photo-1434944189734-4c8c46e3e2e8?w=300&h=300&fit=crop',
        badge: 'Bestseller'
    },
    '3': {
        id: '3',
        name: 'Bluetooth Speaker',
        price: 79.99,
        originalPrice: 99.99,
        image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300&h=300&fit=crop',
        badge: 'New'
    },
    '4': {
        id: '4',
        name: 'Wireless Charger',
        price: 39.99,
        originalPrice: 59.99,
        image: 'https://images.unsplash.com/photo-1616464547203-83df5fe181b5?w=300&h=300&fit=crop',
        badge: 'Eco-Friendly'
    },
    '5': {
        id: '5',
        name: 'Laptop Stand',
        price: 59.99,
        originalPrice: 79.99,
        image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=300&h=300&fit=crop',
        badge: 'Ergonomic'
    },
    '6': {
        id: '6',
        name: 'USB-C Hub',
        price: 49.99,
        originalPrice: 69.99,
        image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=300&h=300&fit=crop',
        badge: 'Essential'
    }
};

// Application state
let selectedProducts = new Set();
const BUNDLE_DISCOUNT_PERCENTAGE = 0.30; // 30% discount
const MIN_BUNDLE_SIZE = 3;

// DOM elements
const productCards = document.querySelectorAll('.product-card');
const addBundleButtons = document.querySelectorAll('.add-to-bundle-btn');
const selectedCountElement = document.getElementById('selected-count');
const progressFillElement = document.getElementById('progress-fill');
const selectedProductsContainer = document.getElementById('selected-products');
const subtotalElement = document.getElementById('subtotal');
const discountAmountElement = document.getElementById('discount-amount');
const totalPriceElement = document.getElementById('total-price');
const discountInfoElement = document.getElementById('discount-info');
const discountRowElement = document.getElementById('discount-row');
const bundleSavingsElement = document.getElementById('bundle-savings');
const savingsAmountElement = document.getElementById('savings-amount');
const addBundleBtnElement = document.getElementById('add-bundle-btn');
const modalOverlay = document.getElementById('modal-overlay');
const modalSummary = document.getElementById('modal-summary');
const modalClose = document.getElementById('modal-close');
const continueShoppingBtn = document.getElementById('continue-shopping');
const viewCartBtn = document.getElementById('view-cart');

// Utility functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function calculateSubtotal() {
    let subtotal = 0;
    selectedProducts.forEach(productId => {
        subtotal += PRODUCTS[productId].price;
    });
    return subtotal;
}

function calculateDiscount(subtotal) {
    return selectedProducts.size >= MIN_BUNDLE_SIZE ? subtotal * BUNDLE_DISCOUNT_PERCENTAGE : 0;
}

function calculateTotal(subtotal, discount) {
    return subtotal - discount;
}

function updateProgressBar() {
    const progress = Math.min((selectedProducts.size / MIN_BUNDLE_SIZE) * 100, 100);
    progressFillElement.style.width = `${progress}%`;
    selectedCountElement.textContent = selectedProducts.size;
    
    // Add animation effect
    progressFillElement.style.transition = 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
}

function createSelectedProductElement(productId) {
    const product = PRODUCTS[productId];
    const productElement = document.createElement('div');
    productElement.className = 'selected-product';
    productElement.setAttribute('data-product-id', productId);
    
    productElement.innerHTML = `
        <div class="selected-product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="selected-product-info">
            <div class="selected-product-name">${product.name}</div>
            <div class="selected-product-price">${formatPrice(product.price)}</div>
        </div>
        <button class="remove-product" onclick="removeProductFromBundle('${productId}')" aria-label="Remove ${product.name}">
            ×
        </button>
    `;
    
    // Add entrance animation
    productElement.style.opacity = '0';
    productElement.style.transform = 'translateX(-20px)';
    
    setTimeout(() => {
        productElement.style.transition = 'all 0.3s ease';
        productElement.style.opacity = '1';
        productElement.style.transform = 'translateX(0)';
    }, 10);
    
    return productElement;
}

function updateSelectedProductsDisplay() {
    // Clear existing selected products
    selectedProductsContainer.innerHTML = '';
    
    if (selectedProducts.size === 0) {
        selectedProductsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🛍️</div>
                <p>Select products to build your bundle</p>
            </div>
        `;
    } else {
        selectedProducts.forEach(productId => {
            const productElement = createSelectedProductElement(productId);
            selectedProductsContainer.appendChild(productElement);
        });
    }
}

function updatePricingDisplay() {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount(subtotal);
    const total = calculateTotal(subtotal, discount);
    const savings = discount;
    
    // Update price elements
    subtotalElement.textContent = formatPrice(subtotal);
    discountAmountElement.textContent = formatPrice(discount);
    totalPriceElement.textContent = formatPrice(total);
    savingsAmountElement.textContent = formatPrice(savings);
    
    // Show/hide discount-related elements
    const showDiscount = selectedProducts.size >= MIN_BUNDLE_SIZE;
    discountInfoElement.style.display = showDiscount ? 'block' : 'none';
    discountRowElement.style.display = showDiscount ? 'flex' : 'none';
    bundleSavingsElement.style.display = showDiscount ? 'block' : 'none';
    
    // Enable/disable bundle button
    addBundleBtnElement.disabled = selectedProducts.size < MIN_BUNDLE_SIZE;
    
    // Add visual feedback for pricing changes
    if (showDiscount) {
        totalPriceElement.style.animation = 'none';
        setTimeout(() => {
            totalPriceElement.style.animation = 'pulse 0.5s ease';
        }, 10);
    }
}

function updateProductCardState(productId, isSelected) {
    const productCard = document.querySelector(`[data-product-id="${productId}"]`);
    const button = productCard.querySelector('.add-to-bundle-btn');
    const buttonText = button.querySelector('.btn-text');
    const buttonIcon = button.querySelector('.btn-icon');
    
    if (isSelected) {
        productCard.classList.add('selected');
        button.classList.add('added');
        buttonText.textContent = 'Added to Bundle';
        buttonIcon.textContent = '✓';
        
        // Add success animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
        
    } else {
        productCard.classList.remove('selected');
        button.classList.remove('added');
        buttonText.textContent = 'Add to Bundle';
        buttonIcon.textContent = '+';
    }
}

function addProductToBundle(productId) {
    if (selectedProducts.has(productId)) {
        return; // Product already selected
    }
    
    selectedProducts.add(productId);
    updateProductCardState(productId, true);
    updateProgressBar();
    updateSelectedProductsDisplay();
    updatePricingDisplay();
    
    // Show notification for first discount activation
    if (selectedProducts.size === MIN_BUNDLE_SIZE) {
        showNotification('🎉 Bundle discount activated! You\'re saving 30%!', 'success');
    }
    
    // Analytics tracking
    console.log(`Product added to bundle: ${PRODUCTS[productId].name}`);
    console.log(`Current bundle size: ${selectedProducts.size}`);
}

function removeProductFromBundle(productId) {
    if (!selectedProducts.has(productId)) {
        return; // Product not in bundle
    }
    
    selectedProducts.delete(productId);
    updateProductCardState(productId, false);
    updateProgressBar();
    updateSelectedProductsDisplay();
    updatePricingDisplay();
    
    // Show notification if discount is lost
    if (selectedProducts.size === MIN_BUNDLE_SIZE - 1) {
        showNotification('Bundle discount removed. Add one more item to get 30% off!', 'info');
    }
    
    // Analytics tracking
    console.log(`Product removed from bundle: ${PRODUCTS[productId].name}`);
    console.log(`Current bundle size: ${selectedProducts.size}`);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1001;
        max-width: 400px;
        padding: 15px 20px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        font-family: 'Inter', sans-serif;
        transform: translateX(100%);
        opacity: 0;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    // Set type-specific styles
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #059669, #047857)';
        notification.style.color = 'white';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
        notification.style.color = 'white';
    } else {
        notification.style.background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
        notification.style.color = 'white';
    }
    
    // Add to DOM and animate in
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 10);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
}

function showBundleModal() {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount(subtotal);
    const total = calculateTotal(subtotal, discount);
    
    // Create modal summary
    let summaryHTML = '<h4>Bundle Summary:</h4><ul>';
    selectedProducts.forEach(productId => {
        const product = PRODUCTS[productId];
        summaryHTML += `<li>${product.name} - ${formatPrice(product.price)}</li>`;
    });
    summaryHTML += '</ul>';
    summaryHTML += `<div style="border-top: 1px solid #e5e7eb; margin-top: 15px; padding-top: 15px;">`;
    summaryHTML += `<div style="display: flex; justify-content: space-between; margin-bottom: 8px;"><span>Subtotal:</span><span>${formatPrice(subtotal)}</span></div>`;
    if (discount > 0) {
        summaryHTML += `<div style="display: flex; justify-content: space-between; margin-bottom: 8px; color: #059669;"><span>Discount (30%):</span><span>-${formatPrice(discount)}</span></div>`;
    }
    summaryHTML += `<div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 1.1rem;"><span>Total:</span><span>${formatPrice(total)}</span></div>`;
    summaryHTML += '</div>';
    
    modalSummary.innerHTML = summaryHTML;
    modalOverlay.style.display = 'flex';
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Analytics tracking
    console.log('Bundle added to cart:', {
        products: Array.from(selectedProducts).map(id => PRODUCTS[id]),
        subtotal,
        discount,
        total,
        itemCount: selectedProducts.size
    });
}

function hideBundleModal() {
    modalOverlay.style.display = 'none';
    document.body.style.overflow = '';
}

function resetBundle() {
    selectedProducts.clear();
    
    // Reset all product cards
    productCards.forEach(card => {
        const productId = card.getAttribute('data-product-id');
        updateProductCardState(productId, false);
    });
    
    updateProgressBar();
    updateSelectedProductsDisplay();
    updatePricingDisplay();
    
    showNotification('Bundle cleared. Start building your new bundle!', 'info');
}

// Event Listeners
function initializeEventListeners() {
    // Add to bundle button clicks
    addBundleButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = button.getAttribute('data-product-id');
            
            if (selectedProducts.has(productId)) {
                removeProductFromBundle(productId);
            } else {
                addProductToBundle(productId);
            }
        });
    });
    
    // Add bundle to cart button
    addBundleBtnElement.addEventListener('click', (e) => {
        e.preventDefault();
        if (selectedProducts.size >= MIN_BUNDLE_SIZE) {
            showBundleModal();
        }
    });
    
    // Modal event listeners
    modalClose.addEventListener('click', hideBundleModal);
    continueShoppingBtn.addEventListener('click', () => {
        hideBundleModal();
        resetBundle();
    });
    viewCartBtn.addEventListener('click', () => {
        hideBundleModal();
        showNotification('Redirecting to cart... (Demo functionality)', 'info');
        // In a real app, this would redirect to the cart page
    });
    
    // Close modal when clicking outside
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            hideBundleModal();
        }
    });
    
    // Keyboard support for modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.style.display === 'flex') {
            hideBundleModal();
        }
    });
    
    // Product card hover effects for accessibility
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            if (!card.classList.contains('selected')) {
                card.style.transform = 'translateY(-4px)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('selected')) {
                card.style.transform = 'translateY(0)';
            }
        });
    });
}

// Keyboard navigation support
function initializeKeyboardSupport() {
    addBundleButtons.forEach((button, index) => {
        button.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'ArrowRight':
                case 'ArrowDown':
                    e.preventDefault();
                    const nextIndex = (index + 1) % addBundleButtons.length;
                    addBundleButtons[nextIndex].focus();
                    break;
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    const prevIndex = index > 0 ? index - 1 : addBundleButtons.length - 1;
                    addBundleButtons[prevIndex].focus();
                    break;
            }
        });
    });
}

// Performance monitoring
function initializePerformanceMonitoring() {
    // Track bundle interaction performance
    let interactionStartTime;
    
    addBundleButtons.forEach(button => {
        button.addEventListener('mousedown', () => {
            interactionStartTime = performance.now();
        });
        
        button.addEventListener('click', () => {
            if (interactionStartTime) {
                const interactionTime = performance.now() - interactionStartTime;
                console.log(`Bundle interaction completed in: ${interactionTime.toFixed(2)}ms`);
            }
        });
    });
    
    // Track page load performance
    window.addEventListener('load', () => {
        if (performance && performance.timing) {
            const timing = performance.timing;
            const loadTime = timing.loadEventEnd - timing.navigationStart;
            console.log(`Bundle Builder page load time: ${loadTime}ms`);
        }
    });
}

// Accessibility enhancements
function initializeAccessibility() {
    // Add ARIA labels and descriptions
    addBundleButtons.forEach(button => {
        const productId = button.getAttribute('data-product-id');
        const product = PRODUCTS[productId];
        button.setAttribute('aria-describedby', `product-${productId}-description`);
        button.setAttribute('aria-label', `Add ${product.name} to bundle for ${formatPrice(product.price)}`);
    });
    
    // Update ARIA states when products are selected
    const updateAriaStates = () => {
        addBundleButtons.forEach(button => {
            const productId = button.getAttribute('data-product-id');
            const isSelected = selectedProducts.has(productId);
            button.setAttribute('aria-pressed', isSelected);
        });
        
        // Update bundle button state
        addBundleBtnElement.setAttribute('aria-disabled', selectedProducts.size < MIN_BUNDLE_SIZE);
    };
    
    // Call initially and on changes
    updateAriaStates();
    
    // Override the existing functions to include accessibility updates
    const originalAddProduct = addProductToBundle;
    const originalRemoveProduct = removeProductFromBundle;
    
    addProductToBundle = function(productId) {
        originalAddProduct(productId);
        updateAriaStates();
    };
    
    removeProductFromBundle = function(productId) {
        originalRemoveProduct(productId);
        updateAriaStates();
    };
}

// Error handling
function initializeErrorHandling() {
    window.addEventListener('error', (e) => {
        console.error('Bundle Builder Error:', e.error);
        showNotification('An error occurred. Please refresh the page.', 'error');
    });
    
    // Handle API or network errors (for future cart integration)
    window.addEventListener('unhandledrejection', (e) => {
        console.error('Bundle Builder Promise Rejection:', e.reason);
        showNotification('A network error occurred. Please try again.', 'error');
    });
}

// Make functions globally available
window.removeProductFromBundle = removeProductFromBundle;

// Application initialization
function initializeBundleBuilder() {
    try {
        console.log('Initializing Bundle Builder...');
        
        // Initialize all components
        initializeEventListeners();
        initializeKeyboardSupport();
        initializePerformanceMonitoring();
        initializeAccessibility();
        initializeErrorHandling();
        
        // Set initial state
        updateProgressBar();
        updateSelectedProductsDisplay();
        updatePricingDisplay();
        
        // Show welcome message
        setTimeout(() => {
            showNotification('Welcome! Select 3+ products to unlock a 30% bundle discount! 🎁', 'info');
        }, 1000);
        
        console.log('Bundle Builder initialized successfully');
        console.log(`Loaded ${Object.keys(PRODUCTS).length} products`);
        
    } catch (error) {
        console.error('Failed to initialize Bundle Builder:', error);
        showNotification('Failed to initialize the application. Please refresh the page.', 'error');
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeBundleBuilder);
} else {
    initializeBundleBuilder();
}

// Export for testing and external use
window.BundleBuilder = {
    addProductToBundle,
    removeProductFromBundle,
    selectedProducts,
    calculateSubtotal,
    calculateDiscount,
    formatPrice,
    PRODUCTS
};
