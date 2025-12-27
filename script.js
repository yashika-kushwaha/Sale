// ===== MOBILE MENU TOGGLE =====
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', function () {
    navMenu.classList.toggle('active');

    // Change icon
    const icon = this.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.querySelector('i').classList.remove('fa-times');
        mobileToggle.querySelector('i').classList.add('fa-bars');
    });
});



// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// ===== LOGIN BUTTON =====
const loginBtn = document.getElementById('loginBtn');
loginBtn.addEventListener('click', function () {
    alert('Login functionality would be implemented here!');
});

// ===== SEARCH ICON =====
const searchIcon = document.getElementById('searchIcon');
searchIcon.addEventListener('click', function () {
    const searchTerm = prompt('What are you looking for?');
    if (searchTerm) {
        alert(`Searching for: "${searchTerm}"\nThis would redirect to search results in a real application.`);
    }
});

// ===== CART INTERACTIONS =====
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.querySelector('.cart-count');
let cartItems = 3; // Initial cart count

// Add to cart buttons
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function () {
        const productName = this.closest('.product-item, .bestseller-card').querySelector('.product-name, .bestseller-name').textContent;
        cartItems++;
        cartCount.textContent = cartItems;

        // Animation
        cartIcon.classList.add('pulse');
        setTimeout(() => {
            cartIcon.classList.remove('pulse');
        }, 500);

        // Notification
        showNotification(`"${productName}" added to cart!`, 'success');
    });
});

// Quick view buttons
document.querySelectorAll('.quick-view').forEach(button => {
    button.addEventListener('click', function (e) {
        e.stopPropagation();
        const productName = this.closest('.product-item').querySelector('.product-name').textContent;
        showNotification(`Opening quick view for "${productName}"`, 'info');
    });
});

// ===== TESTIMONIALS SLIDER =====
const testimonialsSlider = document.getElementById('testimonialsSlider');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
const totalSlides = document.querySelectorAll('.testimonial-card').length;

// Update slider position
function updateSlider() {
    testimonialsSlider.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Next button
nextBtn.addEventListener('click', function () {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
});

// Previous button
prevBtn.addEventListener('click', function () {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
});

// Dot clicks
dots.forEach((dot, index) => {
    dot.addEventListener('click', function () {
        currentSlide = index;
        updateSlider();
    });
});

// Auto slide every 5 seconds
setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}, 5000);

// ===== NEWSLETTER FORM =====
const newsletterForm = document.getElementById('newsletterForm');
newsletterForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const emailInput = this.querySelector('.newsletter-input');
    const email = emailInput.value.trim();

    if (!email) {
        showNotification('Please enter your email address', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Simulate subscription
    showNotification('Thank you for subscribing to our newsletter!', 'success');
    emailInput.value = '';

    // In a real application, you would send the data to a server here
    console.log('Newsletter subscription:', email);
});

// ===== ANIMATION ON SCROLL =====
function animateOnScroll() {
    const elements = document.querySelectorAll('.category-card, .product-item, .bestseller-card, .feature-card');

    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if (elementPosition < screenPosition) {
            element.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}

// Initial animation for hero section
window.addEventListener('load', () => {
    document.querySelectorAll('.hero-left, .hero-center, .hero-right').forEach(el => {
        el.classList.add('animate');
    });

    // Animate on scroll
    animateOnScroll();
});

// Animate on scroll
window.addEventListener('scroll', animateOnScroll);

// ===== HELPER FUNCTIONS =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Style notification
    notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 15px 25px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 9999;
                transform: translateX(150%);
                transition: transform 0.3s ease;
                max-width: 350px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            `;

    // Set color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#4CAF50';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#F44336';
    } else {
        notification.style.backgroundColor = '#2196F3';
    }

    // Add to DOM
    document.body.appendChild(notification);

    // Show with animation
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// ===== PULSE ANIMATION FOR CART =====
const style = document.createElement('style');
style.textContent = `
            .pulse {
                animation: pulse 0.5s ease;
            }
            
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
        `;
document.head.appendChild(style);

// ===== ADDITIONAL INTERACTIONS =====
// Category cards
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function () {
        const categoryName = this.querySelector('.category-name').textContent;
        showNotification(`Browsing ${categoryName} category`, 'info');
    });
});

// Product cards in hero section
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', function () {
        const productName = this.querySelector('h3').textContent;
        showNotification(`Viewing ${productName} details`, 'info');
    });
});

// Offer button
document.querySelector('.offer-btn').addEventListener('click', function () {
    showNotification('Redirecting to special offers...', 'info');
});
