// ============ EMAILJS CONFIGURATION (REPLACE WITH YOUR KEYS) ============
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_CONTACT_TEMPLATE = "YOUR_CONTACT_TEMPLATE_ID";
const EMAILJS_FEEDBACK_TEMPLATE = "YOUR_FEEDBACK_TEMPLATE_ID";

// Initialize EmailJS (only if you have keys)
if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}


// ============ PRODUCT IMAGE LINKS (UPDATE THESE WITH YOUR LINKS) ============
const productImages = {
    1: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",  // iPhone 15 Pro Max
    2: "https://images.unsplash.com/photo-1695048132943-9d7b4b2b7c1a?w=400",  // iPhone 15 Pro
    3: "https://images.unsplash.com/photo-1678652197831-2d180705cd2c?w=400",  // iPhone 14
    4: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400",  // Samsung S24 Ultra
    5: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",  // Samsung S23
    6: "https://images.unsplash.com/photo-1675506514256-7b9b9db4b7f2?w=400",  // Samsung A54
    7: "https://images.unsplash.com/photo-1678911820864-e2c567c655d6?w=400",  // Xiaomi 13 Pro
    8: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400",  // Redmi Note 13
    9: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=400",  // Tecno Camon 20
    10: "https://images.unsplash.com/photo-1616348436132-7c1f6f8b2b8e?w=400", // Tecno Spark 10
    11: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=400", // Infinix Note 30
    12: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=400"  // Google Pixel 8
};

// Function to get image (works with both online links and local files)
function getImageWithFallback(productId) {
    const product = products.find(p => p.id === productId);
    const imageUrl = productImages[productId];
    
    // Use online link if available
    if (imageUrl) {
        return `<img src="${imageUrl}" 
                     alt="${product?.name || 'Phone'}"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<div style=\"font-size:3rem; display:flex; align-items:center; justify-content:center; height:100%;\">📱</div>'"
                     style="width:100%; height:100%; object-fit:cover;">`;
    }
    
    // Fallback to local image
    return `<img src="images/phones/${productId}.jpg" 
                 alt="Phone"
                 onerror="this.onerror=null; this.parentElement.innerHTML='<div style=\"font-size:3rem; display:flex; align-items:center; justify-content:center; height:100%;\">📱</div>'"
                 style="width:100%; height:100%; object-fit:cover;">`;
}
// ============ CART FUNCTIONS ============
function getCart() {
    return JSON.parse(localStorage.getItem('techjar_cart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('techjar_cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cart-count').forEach(el => { if(el) el.innerText = count; });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.stock) {
        alert('Sorry, this product is out of stock!');
        return;
    }
    let cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, image: `images/phones/${product.id}.jpg`, quantity: 1 });
    }
    saveCart(cart);
    
    // Show success message
    const btn = event?.target;
    if (btn && btn.innerText) {
        const originalText = btn.innerText;
        btn.innerText = 'Added! ✓';
        setTimeout(() => { btn.innerText = originalText; }, 1500);
    }
    alert(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    if (document.getElementById('cart-items')) displayCartItems();
}

function updateQuantity(productId, change) {
    let cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        saveCart(cart);
        if (document.getElementById('cart-items')) displayCartItems();
    }
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function displayCartItems() {
    const cartContainer = document.getElementById('cart-items');
    if (!cartContainer) return;
    const cart = getCart();
    if (cart.length === 0) {
        cartContainer.innerHTML = '<div class="empty-cart" style="text-align:center; padding:2rem;"><i class="fas fa-shopping-cart" style="font-size:3rem; color:#ccc;"></i><p>Your cart is empty</p><a href="products.html" class="btn-primary">Start Shopping</a></div>';
        if (document.getElementById('subtotal')) document.getElementById('subtotal').innerText = '$0';
        if (document.getElementById('total')) document.getElementById('total').innerText = '$0';
        return;
    }
    
    cartContainer.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return `
            <div class="cart-item">
                <div class="cart-item-image" style="width:80px; height:80px; background:#f0f0f0; border-radius:10px; display:flex; align-items:center; justify-content:center;">
                    ${product ? (product.id <= 12 ? `<img src="images/phones/${product.id}.jpg" style="width:100%; height:100%; object-fit:cover; border-radius:10px;" onerror="this.style.display='none'; this.parentElement.innerHTML='📱'">` : '📱') : '📱'}
                </div>
                <div class="cart-item-details" style="flex:1;">
                    <div class="cart-item-title" style="font-weight:600;">${item.name}</div>
                    <div class="cart-item-price" style="color:var(--primary);">$${item.price}</div>
                    <div class="cart-item-quantity" style="display:flex; align-items:center; gap:0.5rem; margin-top:0.5rem;">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)" style="background:#f0f0f0; border:none; width:30px; height:30px; border-radius:5px; cursor:pointer;">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)" style="background:#f0f0f0; border:none; width:30px; height:30px; border-radius:5px; cursor:pointer;">+</button>
                    </div>
                    <div class="remove-item" onclick="removeFromCart(${item.id})" style="color:var(--danger); cursor:pointer; margin-top:0.5rem; font-size:0.8rem;">Remove</div>
                </div>
                <div class="cart-item-total" style="font-weight:600;">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <hr style="margin:1rem 0;">
        `;
    }).join('');
    
    const subtotal = getCartTotal();
    if (document.getElementById('subtotal')) document.getElementById('subtotal').innerText = `$${subtotal.toFixed(2)}`;
    if (document.getElementById('total')) document.getElementById('total').innerText = `$${subtotal.toFixed(2)}`;
}



// ============ ADVANCED PRODUCT DISPLAY ============
let currentBrand = 'all';function getImageWithFallback(productId) {
    // Find the product
    const product = products.find(p => p.id === productId);
    
    // If product has an imageUrl, use it
    if (product && product.imageUrl) {
        return `<img src="${product.imageUrl}" 
                     alt="${product.name}"
                     onerror="this.onerror=null; this.parentElement.innerHTML='<div style=\"font-size:3rem; display:flex; align-items:center; justify-content:center; height:100%;\">📱</div>'"
                     style="width:100%; height:100%; object-fit:cover;">`;
    }
    
    // Fallback to local image
    return `<img src="images/phones/${productId}.jpg" 
                 alt="Phone"
                 onerror="this.onerror=null; this.parentElement.innerHTML='<div style=\"font-size:3rem; display:flex; align-items:center; justify-content:center; height:100%;\">📱</div>'"
                 style="width:100%; height:100%; object-fit:cover;">`;
}
let currentStorage = 'all';
let currentPriceMin = 0;
let currentPriceMax = 1500;
let currentSearchTerm = '';
let currentSort = 'default';

function displayProductsAdvanced(productsToShow, containerId = 'all-products') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (productsToShow.length === 0) {
        const noResults = document.getElementById('no-results');
        if (noResults) noResults.style.display = 'flex';
        container.innerHTML = '';
        const countSpan = document.getElementById('products-count');
        if (countSpan) countSpan.innerText = '0';
        return;
    }
    
    const noResults = document.getElementById('no-results');
    if (noResults) noResults.style.display = 'none';
    const countSpan = document.getElementById('products-count');
    if (countSpan) countSpan.innerText = productsToShow.length;
    
    container.innerHTML = productsToShow.map(product => {
        const isLowStock = product.stock && product.quantity && product.quantity < 5;
        return `
            <div class="product-card-modern" data-id="${product.id}">
                ${product.featured ? '<div class="product-badge featured">🔥 Featured</div>' : ''}
                <div class="product-image-modern">
                    ${getImageWithFallback(product.id)}
                </div>
                <div class="product-info-modern">
                    <span class="product-brand">${product.brand}</span>
                    <h3 class="product-title-modern">${product.name}</h3>
                    <div class="product-specs-modern">
                        <span class="spec-tag"><i class="fas fa-memory"></i> ${product.storage}</span>
                        <span class="spec-tag"><i class="fas fa-camera"></i> ${product.specs.split(',')[0]}</span>
                    </div>
                    <div class="product-price-modern">
                        $${product.price}
                    </div>
                    <div class="availability-badge ${product.stock ? 'in-stock' : 'out-of-stock'}">
                        <i class="fas ${product.stock ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                        ${product.stock ? (isLowStock ? 'Low Stock' : 'In Stock') : 'Out of Stock'}
                    </div>
                    <button class="add-to-cart-modern" onclick="addToCart(${product.id})" ${!product.stock ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function filterProductsAdvanced() {
    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(currentSearchTerm) || 
                             product.brand.toLowerCase().includes(currentSearchTerm);
        const matchesBrand = currentBrand === 'all' || product.brand === currentBrand;
        const matchesPrice = product.price >= currentPriceMin && product.price <= currentPriceMax;
        const matchesStorage = currentStorage === 'all' || product.storage === currentStorage;
        return matchesSearch && matchesBrand && matchesPrice && matchesStorage;
    });
    
    if (currentSort === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    displayProductsAdvanced(filtered, 'all-products');
}

function resetAllFilters() {
    currentBrand = 'all';
    currentStorage = 'all';
    currentPriceMin = 0;
    currentPriceMax = 1500;
    currentSearchTerm = '';
    currentSort = 'default';
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    const priceSlider = document.getElementById('price-min-range');
    if (priceSlider) {
        priceSlider.value = 0;
        const priceMinSpan = document.getElementById('price-min-value');
        if (priceMinSpan) priceMinSpan.innerText = '0';
    }
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = 'default';
    
    document.querySelectorAll('.chip').forEach(chip => {
        chip.classList.remove('active');
        if (chip.dataset.brand === 'all') chip.classList.add('active');
    });
    document.querySelectorAll('.storage-chip').forEach(chip => {
        chip.classList.remove('active');
        if (chip.dataset.storage === 'all') chip.classList.add('active');
    });
    
    filterProductsAdvanced();
}

function setupAdvancedFilters() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchTerm = e.target.value.toLowerCase();
            filterProductsAdvanced();
        });
    }
    
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentBrand = chip.dataset.brand;
            filterProductsAdvanced();
        });
    });
    
    document.querySelectorAll('.storage-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.storage-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentStorage = chip.dataset.storage;
            filterProductsAdvanced();
        });
    });
    
    const priceSlider = document.getElementById('price-min-range');
    if (priceSlider) {
        priceSlider.addEventListener('input', (e) => {
            currentPriceMin = parseInt(e.target.value);
            const priceMinSpan = document.getElementById('price-min-value');
            if (priceMinSpan) priceMinSpan.innerText = currentPriceMin;
            filterProductsAdvanced();
        });
    }
    
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            filterProductsAdvanced();
        });
    }
    
    const clearBtn = document.getElementById('clear-filters');
    if (clearBtn) {
        clearBtn.addEventListener('click', resetAllFilters);
    }
}

function setupBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.style.display = 'flex';
        } else {
            btn.style.display = 'none';
        }
    });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============ CHECKOUT FUNCTIONS ============
function estimateDelivery() {
    const country = document.getElementById('country')?.value;
    const estimateInput = document.getElementById('delivery-estimate');
    if (!estimateInput) return;
    if (country === 'Cameroon') estimateInput.value = '$15 (2-5 days)';
    else if (country === 'Nigeria') estimateInput.value = '$20 (3-6 days)';
    else if (country === 'Other') estimateInput.value = 'Contact us for quote (7-14 days)';
    else estimateInput.value = '';
}

function generateOrderNumber() {
    return 'TECHJAR-' + Date.now().toString().slice(-8) + '-' + Math.floor(Math.random() * 1000);
}

function saveOrder(order) {
    const orders = JSON.parse(localStorage.getItem('techjar_orders') || '[]');
    orders.push(order);
    localStorage.setItem('techjar_orders', JSON.stringify(orders));
}

function setupCheckout() {
    const form = document.getElementById('checkout-form');
    if (!form) return;
    const summaryDiv = document.getElementById('checkout-summary');
    const cart = getCart();
    if (summaryDiv && cart.length > 0) {
        summaryDiv.innerHTML = cart.map(item => `<div style="display:flex; justify-content:space-between; padding:0.5rem 0;"><span>${item.name} x${item.quantity}</span><span>$${(item.price * item.quantity).toFixed(2)}</span></div>`).join('') +
            `<div style="display:flex; justify-content:space-between; padding-top:1rem; font-weight:700; border-top:2px solid #eee;"><span>Total</span><span>$${getCartTotal().toFixed(2)}</span></div>`;
    }
    
    form.onsubmit = function(e) {
        e.preventDefault();
        const fullname = document.getElementById('fullname').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const address = document.getElementById('address').value;
        const country = document.getElementById('country').value;
        const payment = document.querySelector('input[name="payment"]:checked')?.value;
        const cart = getCart();
        
        if (cart.length === 0) { alert('Your cart is empty!'); return; }
        if (!fullname || !phone || !address || !country) { alert('Please fill all required fields'); return; }
        
        const orderNumber = generateOrderNumber();
        const order = { orderNumber, fullname, phone, email, address, country, payment, items: cart, total: getCartTotal(), status: 'pending', date: new Date().toISOString() };
        saveOrder(order);
        localStorage.removeItem('techjar_cart');
        updateCartCount();
        
        alert(`Order placed successfully!\nOrder Number: ${orderNumber}\nPayment Method: ${payment}\n\nUse this order number to track your order.`);
        window.location.href = 'track-order.html';
    };
}

function trackOrder() {
    const orderNum = document.getElementById('order-number')?.value;
    const resultDiv = document.getElementById('tracking-result');
    if (!orderNum) { alert('Please enter order number'); return; }
    const orders = JSON.parse(localStorage.getItem('techjar_orders') || '[]');
    const order = orders.find(o => o.orderNumber === orderNum);
    if (!resultDiv) return;
    if (!order) { resultDiv.style.display = 'block'; resultDiv.innerHTML = '<div style="color:red;">Order not found. Please check your order number.</div>'; return; }
    
    const statusSteps = [
        { label: 'Order Placed', status: 'pending', icon: 'fa-check-circle' },
        { label: 'Processing', status: 'processing', icon: 'fa-cogs' },
        { label: 'Shipped', status: 'shipped', icon: 'fa-truck' },
        { label: 'Delivered', status: 'delivered', icon: 'fa-home' }
    ];
    let currentStatusIndex = 0;
    if (order.status === 'processing') currentStatusIndex = 1;
    else if (order.status === 'shipped') currentStatusIndex = 2;
    else if (order.status === 'delivered') currentStatusIndex = 3;
    
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `<h3>Order #${order.orderNumber}</h3><div class="order-status">${statusSteps.map((step, idx) => `<div class="status-step ${idx <= currentStatusIndex ? 'completed' : ''}" style="display:flex; align-items:center; gap:1rem; padding:0.8rem;"><i class="fas ${step.icon}" style="color:${idx <= currentStatusIndex ? '#22c55e' : '#ccc'}"></i><div><strong>${step.label}</strong></div></div>`).join('')}</div><div><strong>Delivery Address:</strong> ${order.address}</div><div><strong>Total:</strong> $${order.total}</div>`;
}

// ============ FEEDBACK FUNCTIONS ============
function setupStarRating() {
    const stars = document.querySelectorAll('.star-rating i');
    stars.forEach(star => {
        star.onclick = function() {
            const rating = parseInt(this.dataset.rating);
            document.getElementById('rating-value').value = rating;
            stars.forEach(s => {
                if (parseInt(s.dataset.rating) <= rating) s.className = 'fas fa-star';
                else s.className = 'far fa-star';
            });
        };
    });
}

function loadFeedback() {
    const feedbacks = JSON.parse(localStorage.getItem('techjar_feedback') || '[]');
    const container = document.getElementById('feedback-list');
    if (!container) return;
    if (feedbacks.length === 0) { container.innerHTML = '<p>No reviews yet. Be the first!</p>'; return; }
    container.innerHTML = feedbacks.slice(-5).reverse().map(f => `<div style="background:#f8fafc; padding:1rem; border-radius:10px; margin-bottom:1rem;"><strong>${f.name}</strong> ${'⭐'.repeat(f.rating)}<p>${f.message}</p><small>${new Date(f.date).toLocaleDateString()}</small></div>`).join('');
}

function setupFeedbackForm() {
    const form = document.getElementById('feedback-form');
    if (!form) return;
    form.onsubmit = function(e) {
        e.preventDefault();
        const name = document.getElementById('feedback-name').value;
        const rating = document.getElementById('rating-value').value;
        const message = document.getElementById('feedback-message').value;
        if (!name || rating == 0 || !message) { alert('Please fill all required fields and select a rating'); return; }
        const feedback = { name, rating: parseInt(rating), message, date: new Date().toISOString() };
        const feedbacks = JSON.parse(localStorage.getItem('techjar_feedback') || '[]');
        feedbacks.push(feedback);
        localStorage.setItem('techjar_feedback', JSON.stringify(feedbacks));
        document.getElementById('feedback-status').innerHTML = '<div style="color:green; padding:0.5rem;">Thank you for your feedback!</div>';
        form.reset();
        document.getElementById('rating-value').value = 0;
        document.querySelectorAll('.star-rating i').forEach(s => s.className = 'far fa-star');
        loadFeedback();
        setTimeout(() => { const statusDiv = document.getElementById('feedback-status'); if(statusDiv) statusDiv.innerHTML = ''; }, 3000);
    };
}

function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.onsubmit = function(e) {
        e.preventDefault();
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value;
        if (!name || !email || !subject || !message) { alert('Please fill all fields'); return; }
        
        // Store locally since EmailJS needs setup
        const contactMsg = { name, email, subject, message, date: new Date().toISOString() };
        const messages = JSON.parse(localStorage.getItem('techjar_contacts') || '[]');
        messages.push(contactMsg);
        localStorage.setItem('techjar_contacts', JSON.stringify(messages));
        
        document.getElementById('contact-status').innerHTML = '<div style="color:green; padding:0.5rem;">Message sent! We\'ll reply within 24 hours.</div>';
        form.reset();
        setTimeout(() => { const statusDiv = document.getElementById('contact-status'); if(statusDiv) statusDiv.innerHTML = ''; }, 5000);
    };
}

// ============ MOBILE MENU ============
function setupMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const menu = document.getElementById('mobileNavLinks');
    if (btn && menu) {
        btn.onclick = () => menu.classList.toggle('show');
    }
}

// ============ SIMPLE PRODUCT DISPLAY (for homepage) ============
function displayProducts(productsToShow, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <div class="product-image" style="height:200px; background:#f0f0f0; display:flex; align-items:center; justify-content:center; font-size:3rem;">
                <img src="images/phones/${product.id}.jpg" style="width:100%; height:100%; object-fit:cover;" onerror="this.style.display='none'; this.parentElement.innerHTML='📱'">
            </div>
            <div class="product-info" style="padding:1rem;">
                <h3>${product.name}</h3>
                <p>${product.specs} • ${product.storage}</p>
                <div style="font-size:1.3rem; color:var(--primary); font-weight:700;">$${product.price}</div>
                <button onclick="addToCart(${product.id})" class="add-to-cart" style="width:100%; padding:0.7rem; background:var(--primary); color:white; border:none; border-radius:10px; margin-top:0.5rem; cursor:pointer;">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// ============ PAGE INITIALIZATION ============
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    setupMobileMenu();
    setupStarRating();
    loadFeedback();
    setupFeedbackForm();
    setupContactForm();
    setupCheckout();
    setupBackToTop();
    
    // Homepage featured products
    if (document.getElementById('featured-products')) {
        displayProducts(products.filter(p => p.featured), 'featured-products');
    }
    
    // Products page - advanced
    if (document.getElementById('all-products')) {
        setupAdvancedFilters();
        displayProductsAdvanced(products, 'all-products');
    }
    
    // Cart page
    if (document.getElementById('cart-items')) {
        displayCartItems();
    }
});