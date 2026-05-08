// Comparison functionality
let comparedBikes = [];

function addToCompare(bikeName) {
    if (!comparedBikes.includes(bikeName)) {
        comparedBikes.push(bikeName);
        updateCompareBar();
        showNotification(`${bikeName} added to comparison!`);
    } else {
        comparedBikes = comparedBikes.filter(bike => bike !== bikeName);
        updateCompareBar();
        showNotification(`${bikeName} removed from comparison!`);
    }
}

function updateCompareBar() {
    const compareBar = document.getElementById('compareBar');
    const compareCount = document.getElementById('compareCount');
    
    if (comparedBikes.length > 0) {
        compareBar.classList.add('show');
        compareCount.textContent = `${comparedBikes.length} bike${comparedBikes.length > 1 ? 's' : ''} selected`;
    } else {
        compareBar.classList.remove('show');
    }
}

function viewComparison() {
    if (comparedBikes.length === 0) {
        alert('Please select at least one bike to compare');
        return;
    }

    let comparisonHTML = 'Bikes Comparison:\n\n';
    comparedBikes.forEach((bike, index) => {
        comparisonHTML += `${index + 1}. ${bike}\n`;
    });
    
    comparisonHTML += '\n✓ Visit our Bikes page for detailed specifications!';
    
    alert(comparisonHTML);
}

function clearComparison() {
    comparedBikes = [];
    updateCompareBar();
    showNotification('Comparison cleared!');
}

// Notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: #2c3e50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 999;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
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
`;
document.head.appendChild(style);

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Active nav link on scroll
    window.addEventListener('scroll', function() {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => link.classList.remove('active'));
        
        if (window.location.pathname.includes('Bikes.html')) {
            document.querySelector('a[href="Bikes.html"]').classList.add('active');
        } else if (window.location.pathname.includes('Price.html')) {
            document.querySelector('a[href="Price.html"]').classList.add('active');
        } else if (window.location.pathname.includes('contact.html')) {
            document.querySelector('a[href="contact.html"]').classList.add('active');
        } else {
            document.querySelector('a[href="index.html"]').classList.add('active');
        }
    });
});

// Lazy loading for images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// Scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑ Top';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 10px 15px;
    background-color: #e74c3c;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    display: none;
    z-index: 998;
    transition: all 0.3s ease;
    font-weight: bold;
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

scrollToTopBtn.addEventListener('mouseenter', () => {
    scrollToTopBtn.style.backgroundColor = '#c0392b';
    scrollToTopBtn.style.transform = 'scale(1.1)';
});

scrollToTopBtn.addEventListener('mouseleave', () => {
    scrollToTopBtn.style.backgroundColor = '#e74c3c';
    scrollToTopBtn.style.transform = 'scale(1)';
});

// Performance: Debounce scroll events
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

window.addEventListener('resize', debounce(() => {
    console.log('Window resized');
}, 300));

// Analytics tracking (simple)
console.log('BikeHub website loaded successfully!');
console.log('Total bikes in comparison:', comparedBikes.length);
