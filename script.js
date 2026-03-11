// Microsoft Clone - Professional JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    
    // Product data
    const products = [
        { id: 1, name: "Surface Laptop 6", price: 1599.99, category: 'surface' },
        { id: 2, name: "Surface Pro 10", price: 999.99, category: 'surface' },
        { id: 3, name: "Xbox Series X", price: 499.99, category: 'gaming' },
        { id: 4, name: "PC Gaming Setup", price: 1499.99, category: 'gaming' },
        { id: 5, name: "Microsoft 365 Business", price: 12.99, category: 'business' },
        { id: 6, name: "Microsoft Teams", price: 12.50, category: 'business' },
        { id: 7, name: "Microsoft Azure", price: 200.00, category: 'business' },
        { id: 8, name: "Dynamics 365", price: 95.00, category: 'business' }
    ];
    
    // Sticky header effect
    const header = document.querySelector('.main-header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Mobile menu toggle
    const mobileMenuBtn = document.createElement('div');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    
    const headerLeft = document.querySelector('.header-left');
    const mainNav = document.querySelector('.main-nav');
    
    // Add mobile menu button for smaller screens
    if (window.innerWidth <= 1085) {
        headerLeft.insertBefore(mobileMenuBtn, mainNav);
    }
    
    mobileMenuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        mobileMenuBtn.innerHTML = mainNav.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Product card interactions
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            if (products[index]) {
                showNotification(`Opening: ${products[index].name}`);
            }
        });
        
        // Add hover sound effect (optional)
        card.addEventListener('mouseenter', () => {
            card.style.cursor = 'pointer';
        });
    });
    
    // Quick links interactions
    const quickLinks = document.querySelectorAll('.quick-link-item a');
    quickLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification(`Navigating to: ${link.textContent}`);
        });
    });
    
    // Button interactions
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification(`Action: ${btn.textContent.trim()}`);
        });
    });
    
    // Product links
    const productLinks = document.querySelectorAll('.product-link');
    productLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification(`Opening: ${link.textContent.replace('›', '').trim()}`);
        });
    });
    
    // Footer links
    const footerLinks = document.querySelectorAll('.footer-section ul li a');
    footerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification(`Opening: ${link.textContent}`);
        });
    });
    
    // Social icons
    const socialIcons = document.querySelectorAll('.social-icons a');
    const socialNames = ['Facebook', 'Twitter', 'LinkedIn', 'YouTube', 'Instagram'];
    socialIcons.forEach((icon, index) => {
        icon.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification(`Opening ${socialNames[index]} page`);
        });
    });
    
    // Header links
    const headerLinks = document.querySelectorAll('.header-right a');
    headerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const text = link.querySelector('span') ? link.querySelector('span').textContent : link.textContent;
            showNotification(`${text} clicked`);
        });
    });
    
    // Logo click
    const logo = document.querySelector('.logo');
    logo.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Returning to Microsoft Home');
    });
    
    // Back to top functionality
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            // Could add back-to-top button here
        }
    });
    
    // Search functionality
    const searchLink = document.querySelector('.search-link');
    searchLink.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Opening search');
    });
    
    // Notification system
    function showNotification(message) {
        // Remove existing notifications
        const existing = document.querySelector('.notification-toast');
        if (existing) existing.remove();
        
        const notification = document.createElement('div');
        notification.className = 'notification-toast';
        notification.innerHTML = `
            <div class="toast-content">
                <i class="fas fa-info-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: #1b1b1b;
            color: #fff;
            padding: 16px 24px;
            border-radius: 4px;
            z-index: 10000;
            animation: slideUp 0.3s ease;
            font-family: 'Segoe UI', sans-serif;
            box-shadow: 0 4px 16px rgba(0,0,0,0.2);
        `;
        
        const toastContent = notification.querySelector('.toast-content');
        toastContent.style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
        `;
        
        const icon = toastContent.querySelector('i');
        icon.style.cssText = `
            color: #0078d4;
            font-size: 18px;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideDown 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideUp {
            from {
                transform: translateY(100px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        @keyframes slideDown {
            from {
                transform: translateY(0);
                opacity: 1;
            }
            to {
                transform: translateY(100px);
                opacity: 0;
            }
        }
        
        @media (max-width: 1085px) {
            .main-nav.active {
                display: flex;
                flex-direction: column;
                position: absolute;
                top: 54px;
                left: 0;
                right: 0;
                background: #fff;
                padding: 20px;
                box-shadow: 0 4px 16px rgba(0,0,0,0.1);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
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
    
    productCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
    console.log('Microsoft Clone loaded successfully!');
    console.log('Features:');
    console.log('- Sticky header');
    console.log('- Product navigation');
    console.log('- Notification system');
    console.log('- Smooth animations');
    console.log('- Responsive design');
    console.log('- Interactive elements');
});

