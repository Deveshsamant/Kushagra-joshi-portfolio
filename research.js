// ===== RESEARCH PAGE JAVASCRIPT =====

// ===== MODAL FUNCTIONS (DEFINE FIRST) =====
function openAbstractModal() {
    console.log('openAbstractModal called'); // Debug log
    
    // Wait for DOM to be ready if needed
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            openAbstractModal();
        });
        return;
    }
    
    const modal = document.getElementById('abstractModal');
    console.log('Modal element:', modal); // Debug log
    
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        console.log('Modal opened successfully, classes:', modal.classList.toString()); // Debug log
    } else {
        console.error('Modal element with ID "abstractModal" not found'); // Debug log
        // Fallback alert for testing
        alert('Modal element not found. Please check the HTML structure.');
    }
}

function closeAbstractModal() {
    console.log('closeAbstractModal called'); // Debug log
    const modal = document.getElementById('abstractModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
        console.log('Modal closed successfully'); // Debug log
    }
}

// ===== GLOBAL VARIABLES =====
let currentTheme = localStorage.getItem('theme') || 'dark';

// ===== MAKE FUNCTIONS GLOBALLY AVAILABLE =====
window.openAbstractModal = openAbstractModal;
window.closeAbstractModal = closeAbstractModal;

// ===== DOM ELEMENTS =====
const themeToggle = document.getElementById('theme-toggle');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeCursor();
    initializeRobotAssistant();
    initializeScrollAnimations();
    initializeTooltips();
    initializePaperAnimations();
    
    // Add theme toggle event listener
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});

// ===== THEME MANAGEMENT =====
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
}

function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
    
    // Add theme transition effect
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateThemeIcon() {
    if (!themeToggle) return;
    
    const icon = themeToggle.querySelector('i');
    if (currentTheme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// ===== CUSTOM CURSOR =====
function initializeCursor() {
    const customCursor = document.getElementById('custom-cursor');
    if (!customCursor) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        const deltaX = mouseX - cursorX;
        const deltaY = mouseY - cursorY;
        
        if (Math.abs(deltaX) > 0.1 || Math.abs(deltaY) > 0.1) {
            cursorX += deltaX * 0.1;
            cursorY += deltaY * 0.1;
            
            customCursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
        }
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Add hover effects
    const hoverElements = document.querySelectorAll('a, button, .paper-card, .impact-card, .keyword, .research-stats .stat-item');
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            customCursor.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            customCursor.classList.remove('hover');
        });
    });
}

// ===== ROBOT ASSISTANT =====
function initializeRobotAssistant() {
    const robotAssistant = document.getElementById('robot-assistant');
    const tooltip = document.getElementById('tooltip');
    
    if (!robotAssistant || !tooltip) return;
    
    let currentTooltip = '';
    let tooltipTimeout;
    
    // Robot click animation
    robotAssistant.addEventListener('click', () => {
        robotAssistant.style.transform = 'scale(0.9)';
        setTimeout(() => {
            robotAssistant.style.transform = 'scale(1)';
        }, 150);
        
        // Show random research message
        const messages = [
            'Explore cutting-edge AI research!',
            'Dive into machine learning insights!',
            'Discover innovative methodologies!',
            'Research is the key to innovation!',
            'Building the future with AI!'
        ];
        
        showTooltip(messages[Math.floor(Math.random() * messages.length)]);
    });
    
    // Show tooltip function
    function showTooltip(message) {
        if (tooltipTimeout) clearTimeout(tooltipTimeout);
        
        tooltip.querySelector('.tooltip-text').textContent = message;
        tooltip.classList.add('show');
        
        tooltipTimeout = setTimeout(() => {
            tooltip.classList.remove('show');
        }, 3000);
    }
    
    // Update tooltip based on hovered element
    document.addEventListener('mouseover', (e) => {
        const element = e.target.closest('[data-tooltip]');
        if (element && element.dataset.tooltip !== currentTooltip) {
            currentTooltip = element.dataset.tooltip;
            showTooltip(currentTooltip);
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        const element = e.target.closest('[data-tooltip]');
        if (element) {
            setTimeout(() => {
                if (!document.querySelector(':hover[data-tooltip]')) {
                    tooltip.classList.remove('show');
                    currentTooltip = '';
                }
            }, 100);
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Special animation for paper cards
                if (entry.target.classList.contains('paper-card')) {
                    entry.target.style.animationDelay = '0.2s';
                }
                
                // Special animation for impact cards
                if (entry.target.classList.contains('impact-card')) {
                    const cards = document.querySelectorAll('.impact-card');
                    const index = Array.from(cards).indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.paper-card, .impact-card, .research-stats .stat-item');
    animatedElements.forEach(el => observer.observe(el));
}

// ===== TOOLTIPS =====
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    const robotAssistant = document.getElementById('robot-assistant');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltipText = e.target.dataset.tooltip;
            if (tooltipText && robotAssistant) {
                const tooltip = robotAssistant.querySelector('.tooltip-text');
                if (tooltip) {
                    tooltip.textContent = tooltipText;
                    robotAssistant.querySelector('.tooltip').classList.add('show');
                }
            }
        });
        
        element.addEventListener('mouseleave', () => {
            if (robotAssistant) {
                robotAssistant.querySelector('.tooltip').classList.remove('show');
            }
        });
    });
}

// ===== PAPER ANIMATIONS =====
function initializePaperAnimations() {
    // Add stagger animation to paper cards
    const paperCards = document.querySelectorAll('.paper-card');
    paperCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Add hover effects to keywords
    const keywords = document.querySelectorAll('.keyword');
    keywords.forEach(keyword => {
        keyword.addEventListener('click', () => {
            // Create ripple effect
            createRippleEffect(keyword);
        });
    });
    
    // Add parallax effect to tech symbols
    const techSymbols = document.querySelectorAll('.tech-symbol');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        techSymbols.forEach((symbol, index) => {
            const rate = scrolled * -0.5 * (index + 1) * 0.1;
            symbol.style.transform = `translateY(${rate}px)`;
        });
    });
}

// ===== MODAL EVENT LISTENERS =====
// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('abstractModal');
    if (e.target === modal) {
        closeAbstractModal();
    }
});

// Close modal with escape key
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('abstractModal');
    if (e.key === 'Escape' && modal && modal.classList.contains('show')) {
        closeAbstractModal();
    }
});

// ===== UTILITY FUNCTIONS =====
function createRippleEffect(element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.transform = 'translate(-50%, -50%) scale(0)';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(6, 182, 212, 0.3)';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'ripple 0.6s ease-out';
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ===== PERFORMANCE OPTIMIZATION =====
// Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// ===== ACCESSIBILITY =====
// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for keyboard navigation
const style = document.createElement('style');
style.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid var(--ai-primary) !important;
        outline-offset: 2px;
    }
    
    @keyframes ripple {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0;
        }
    }
    
    @keyframes fade-in {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .fade-in {
        animation: fade-in 0.6s ease-out forwards;
    }
`;
document.head.appendChild(style);

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Research Page Error:', e.error);
    // Gracefully handle errors without breaking the user experience
});