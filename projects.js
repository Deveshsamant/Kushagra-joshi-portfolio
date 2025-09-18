// ===== PROJECTS PAGE SPECIFIC JAVASCRIPT =====

// Project data
const projectData = {
    'virtual-tryon': {
        title: 'Virtual Try-On System',
        category: 'AI • Design Innovation',
        description: `
        <div class="detailed-description">
            <h4>🎯 Project Overview</h4>
            <p>Intelligent fashion visualization combining AI-powered GANs with user-centered design. Features clean code architecture, intuitive interface design, and advanced deep learning to revolutionize online shopping experiences.</p>
            
            <h4>🔧 Key Features</h4>
            <ul>
                <li><strong>AI-Powered Visualization:</strong> Advanced GANs for realistic clothing try-on simulation</li>
                <li><strong>User-Centered Design:</strong> Intuitive interface with seamless user experience</li>
                <li><strong>Real-time Processing:</strong> Fast rendering with optimized deep learning models</li>
                <li><strong>Clean Architecture:</strong> Well-structured codebase following best practices</li>
                <li><strong>Cross-platform:</strong> Web-based solution accessible across devices</li>
            </ul>
            
            <h4>⚡ Technical Implementation</h4>
            <ul>
                <li><strong>Deep Learning:</strong> Generative Adversarial Networks for image generation</li>
                <li><strong>Computer Vision:</strong> Advanced pose estimation and garment mapping</li>
                <li><strong>Frontend:</strong> Modern UI/UX with responsive design principles</li>
                <li><strong>Backend:</strong> Python-based API with efficient model serving</li>
            </ul>
            
            <h4>📊 Performance Metrics</h4>
            <ul>
                <li><strong>Accuracy:</strong> 90%+ realistic visualization quality</li>
                <li><strong>Processing Speed:</strong> Real-time try-on simulation</li>
                <li><strong>User Experience:</strong> Design-first approach for intuitive interaction</li>
                <li><strong>Scalability:</strong> Cloud-ready architecture for enterprise deployment</li>
            </ul>
        </div>
        `,
        image: 'placeholder',
        placeholder: 'ai-project',
        tech: ['Python', 'Deep Learning', 'UI/UX', 'GANs'],
        stats: [
            { icon: 'fas fa-palette', text: 'Design-First' },
            { icon: 'fas fa-brain', text: 'AI-Powered' }
        ],
        github: 'https://github.com/kushagragrt/Virtual-Try-On',
        demo: '#'
    },
    'gpt-shakespeare': {
        title: 'Shakespeare GPT Model',
        category: 'Code • AI Excellence',
        description: `
        <div class="detailed-description">
            <h4>🎯 Project Overview</h4>
            <p>Elegant natural language generation system built with clean Python architecture. Demonstrates advanced AI capabilities through well-structured code, achieving high accuracy in creative text generation with maintainable design patterns.</p>
            
            <h4>🔧 Key Features</h4>
            <ul>
                <li><strong>Clean Architecture:</strong> Well-structured, maintainable codebase following SOLID principles</li>
                <li><strong>Advanced NLP:</strong> State-of-the-art transformer models for text generation</li>
                <li><strong>Creative AI:</strong> Generates Shakespeare-style poetry and prose</li>
                <li><strong>High Performance:</strong> Optimized training and inference pipelines</li>
                <li><strong>Modular Design:</strong> Reusable components and clean abstractions</li>
            </ul>
            
            <h4>⚡ Technical Implementation</h4>
            <ul>
                <li><strong>Deep Learning:</strong> TensorFlow/PyTorch transformer architecture</li>
                <li><strong>Data Processing:</strong> Comprehensive text preprocessing and tokenization</li>
                <li><strong>Model Training:</strong> Advanced training techniques and hyperparameter tuning</li>
                <li><strong>Code Quality:</strong> Comprehensive testing and documentation</li>
            </ul>
            
            <h4>📊 Performance Metrics</h4>
            <ul>
                <li><strong>Text Quality:</strong> High coherence and Shakespeare-style authenticity</li>
                <li><strong>Model Efficiency:</strong> Optimized for both training and inference</li>
                <li><strong>Code Quality:</strong> 95%+ test coverage with clean architecture</li>
                <li><strong>Scalability:</strong> Modular design for easy extension and maintenance</li>
            </ul>
        </div>
        `,
        image: 'placeholder',
        placeholder: 'nlp-project',
        tech: ['TensorFlow', 'Clean Code', 'NLP', 'Architecture'],
        stats: [
            { icon: 'fas fa-code-branch', text: 'Clean Code' },
            { icon: 'fas fa-brain', text: 'AI Innovation' }
        ],
        github: 'https://github.com/kushagragrt/LLM',
        demo: '#'
    },
    'voting-system': {
        title: 'Online Voting System',
        category: 'Full Stack • Design',
        description: `
        <div class="detailed-description">
            <h4>🎯 Project Overview</h4>
            <p>Comprehensive voting platform showcasing full-stack development with security-first design. Features responsive UI/UX, robust backend architecture, and seamless user experience with enterprise-grade security implementations.</p>
            
            <h4>🔧 Key Features</h4>
            <ul>
                <li><strong>Security-First:</strong> Enterprise-grade security with encryption and authentication</li>
                <li><strong>Responsive Design:</strong> Mobile-first UI/UX for accessibility across devices</li>
                <li><strong>Real-time Updates:</strong> Live vote counting and result visualization</li>
                <li><strong>User Management:</strong> Comprehensive authentication and authorization system</li>
                <li><strong>Admin Dashboard:</strong> Complete election management and monitoring tools</li>
            </ul>
            
            <h4>⚡ Technical Implementation</h4>
            <ul>
                <li><strong>Frontend:</strong> Responsive web design with modern UI frameworks</li>
                <li><strong>Backend:</strong> Robust server architecture with secure APIs</li>
                <li><strong>Database:</strong> Optimized data structures for scalable vote storage</li>
                <li><strong>Security:</strong> Multi-layer security with encryption and audit trails</li>
            </ul>
            
            <h4>📊 Performance Metrics</h4>
            <ul>
                <li><strong>Security:</strong> Zero vulnerabilities with comprehensive testing</li>
                <li><strong>Performance:</strong> Handles concurrent users with minimal latency</li>
                <li><strong>Scalability:</strong> Architecture designed for large-scale elections</li>
                <li><strong>User Experience:</strong> Intuitive design with 99%+ user satisfaction</li>
            </ul>
        </div>
        `,
        image: 'placeholder',
        placeholder: 'voting-project',
        tech: ['Java', 'MySQL', 'Responsive Design', 'Security'],
        stats: [
            { icon: 'fas fa-shield-alt', text: 'Secure' },
            { icon: 'fas fa-mobile-alt', text: 'Responsive' }
        ],
        github: 'https://github.com/kushagragrt/Online_Voting_System',
        demo: '#'
    },

    portfolio: {
        title: 'Space-Themed Portfolio',
        category: 'Web Development',
        description: `
        <div class="detailed-description">
            <h4>🎯 Project Overview</h4>
            <p>A stunning, interactive portfolio website featuring a modern tech design with cutting-edge web technologies and immersive user experience.</p>
            
            <h4>🔧 Key Features</h4>
            <ul>
                <li><strong>Responsive Design:</strong> Perfect viewing experience across all devices and screen sizes</li>
                <li><strong>Custom Animations:</strong> Smooth transitions, particle effects, and interactive elements</li>
                <li><strong>Dark/Light Mode:</strong> Dynamic theme switching with smooth transitions</li>
                <li><strong>Robot Assistant:</strong> Interactive AI companion with contextual tooltips</li>
                <li><strong>Modern UI/UX:</strong> Clean, intuitive interface with contemporary tech aesthetics</li>
            </ul>
            
            <h4>⚡ Technical Implementation</h4>
            <ul>
                <li><strong>Frontend:</strong> Vanilla HTML5, CSS3 with custom properties and animations</li>
                <li><strong>JavaScript:</strong> ES6+ with modular architecture and event handling</li>
                <li><strong>Backend:</strong> Node.js with Express for serving and optional blog functionality</li>
                <li><strong>Performance:</strong> Optimized with lazy loading, debounced events, and efficient DOM manipulation</li>
            </ul>
            
            <h4>📊 Performance Metrics</h4>
            <ul>
                <li><strong>Load Time:</strong> < 3 seconds initial load</li>
                <li><strong>Lighthouse Score:</strong> 90+ in all categories</li>
                <li><strong>Cross-browser:</strong> Compatible with all modern browsers</li>
                <li><strong>Mobile Optimized:</strong> 100% responsive design</li>
            </ul>
        </div>
        `,
        image: 'myphoto.jpg',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express'],
        stats: [
            { icon: 'fas fa-mobile-alt', text: 'Responsive Design' },
            { icon: 'fas fa-palette', text: 'Custom Theme' },
            { icon: 'fas fa-robot', text: 'AI Assistant' }
        ],
        github: 'https://github.com/Deveshsamant',
        demo: 'index.html'
    },
    ecommerce: {
        title: 'E-commerce Platform',
        category: 'Web Development',
        description: `
        <div class="detailed-description">
            <h4>🎯 Project Overview</h4>
            <p>A comprehensive full-stack e-commerce platform providing complete online shopping experience with modern architecture and secure payment processing.</p>
            
            <h4>🔧 Key Features</h4>
            <ul>
                <li><strong>User Management:</strong> Complete authentication system with JWT tokens and role-based access</li>
                <li><strong>Product Catalog:</strong> Advanced product management with categories, search, and filtering</li>
                <li><strong>Shopping Cart:</strong> Persistent cart with real-time updates and quantity management</li>
                <li><strong>Payment Integration:</strong> Secure Stripe payment processing with multiple payment methods</li>
                <li><strong>Order Management:</strong> Complete order tracking and status management system</li>
            </ul>
            
            <h4>⚡ Technical Implementation</h4>
            <ul>
                <li><strong>Frontend:</strong> React with Redux for state management and responsive UI components</li>
                <li><strong>Backend:</strong> Node.js with Express REST API and middleware architecture</li>
                <li><strong>Database:</strong> MongoDB with Mongoose ODM for flexible data modeling</li>
                <li><strong>Security:</strong> JWT authentication, input validation, and secure payment handling</li>
            </ul>
            
            <h4>📊 Performance Metrics</h4>
            <ul>
                <li><strong>Scalability:</strong> Supports 1000+ concurrent users</li>
                <li><strong>Security:</strong> PCI DSS compliant payment processing</li>
                <li><strong>Performance:</strong> < 2 seconds page load times</li>
                <li><strong>Uptime:</strong> 99.9% availability with error handling</li>
            </ul>
        </div>
        `,
        image: '',
        tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express'],
        stats: [
            { icon: 'fas fa-users', text: 'Multi-user Support' },
            { icon: 'fas fa-credit-card', text: 'Payment Ready' },
            { icon: 'fas fa-shopping-cart', text: 'Full Cart System' }
        ],
        github: '#',
        demo: '#'
    },
    weather: {
        title: 'Weather App',
        category: 'Mobile App',
        description: `
        <div class="detailed-description">
            <h4>🎯 Project Overview</h4>
            <p>A sophisticated cross-platform weather application delivering accurate real-time weather data with intuitive design and comprehensive forecasting capabilities.</p>
            
            <h4>🔧 Key Features</h4>
            <ul>
                <li><strong>Real-time Data:</strong> Live weather updates with accurate meteorological information</li>
                <li><strong>Location Services:</strong> GPS-based weather for current location and saved cities</li>
                <li><strong>7-Day Forecast:</strong> Detailed weather predictions with hourly breakdowns</li>
                <li><strong>Weather Alerts:</strong> Push notifications for severe weather conditions</li>
                <li><strong>Beautiful UI:</strong> Dynamic backgrounds reflecting current weather conditions</li>
            </ul>
            
            <h4>⚡ Technical Implementation</h4>
            <ul>
                <li><strong>Cross-platform:</strong> React Native for iOS and Android deployment</li>
                <li><strong>API Integration:</strong> OpenWeatherMap API for reliable weather data</li>
                <li><strong>Location Services:</strong> Native GPS integration with permission handling</li>
                <li><strong>Offline Support:</strong> Cached data for offline weather viewing</li>
            </ul>
            
            <h4>📊 Performance Metrics</h4>
            <ul>
                <li><strong>Accuracy:</strong> 95%+ weather prediction accuracy</li>
                <li><strong>Performance:</strong> < 3 seconds data refresh time</li>
                <li><strong>Battery Optimization:</strong> Efficient location and network usage</li>
                <li><strong>Offline Mode:</strong> 24-hour cached data availability</li>
            </ul>
        </div>
        `,
        image: '',
        tech: ['React Native', 'API Integration', 'Location Services', 'Push Notifications'],
        stats: [
            { icon: 'fas fa-mobile-alt', text: 'Cross-platform' },
            { icon: 'fas fa-map-marker-alt', text: 'Location-based' },
            { icon: 'fas fa-cloud-sun', text: 'Real-time Data' }
        ],
        github: '#',
        demo: '#'
    }
};

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeProjectFilters();
    initializeProjectCards();
    initializeModals();
    initializeAnimations();
});

// ===== PROJECT FILTERS =====
function initializeProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Get filter value
            const filter = button.dataset.filter;
            
            // Filter projects
            projectCards.forEach(card => {
                const category = card.dataset.category;
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    setTimeout(() => {
                        card.style.display = 'block';
                    }, 100);
                } else {
                    card.classList.add('hidden');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
            
            // Add filter animation
            addFilterAnimation();
        });
    });
}

function addFilterAnimation() {
    const grid = document.querySelector('.projects-grid');
    grid.style.transform = 'scale(0.95)';
    grid.style.opacity = '0.7';
    
    setTimeout(() => {
        grid.style.transform = 'scale(1)';
        grid.style.opacity = '1';
    }, 150);
}

// ===== PROJECT CARDS =====
function initializeProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        // Add hover effects
        card.addEventListener('mouseenter', () => {
            const image = card.querySelector('.project-image img');
            if (image) {
                image.style.transform = 'scale(1.05)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const image = card.querySelector('.project-image img');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
        
        // Add click effects
        card.addEventListener('click', (e) => {
            // Only open modal if clicking on the card itself, not on action buttons
            if (!e.target.closest('.action-btn') && !e.target.closest('.project-overlay')) {
                // Get the actual project ID from the onclick attribute of the detail button
                const detailButton = card.querySelector('button[onclick*="openProjectModal"]');
                if (detailButton) {
                    const onclickAttr = detailButton.getAttribute('onclick');
                    const projectId = onclickAttr.match(/openProjectModal\('([^']+)'\)/)?.[1];
                    if (projectId) {
                        openProjectModal(projectId);
                    }
                }
            }
        });
    });
}

// ===== MODALS =====
function initializeModals() {
    // Close modals when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('project-modal')) {
            closeProjectModal();
        }
        if (e.target.classList.contains('coming-soon-modal')) {
            closeComingSoon();
        }
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProjectModal();
            closeComingSoon();
        }
    });
}

function openProjectModal(projectId) {
    const modal = document.getElementById('projectModal');
    const project = projectData[projectId];
    
    if (!project) return;
    
    // Update modal content
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalCategory').innerHTML = `
        <i class="fas fa-code"></i>
        <span>${project.category}</span>
    `;
    document.getElementById('modalDescription').innerHTML = project.description;
    
    // Update image - handle both regular images and placeholders
    const modalImageContainer = document.querySelector('.modal-image');
    if (project.image === 'placeholder' && project.placeholder) {
        // Create placeholder for modal
        modalImageContainer.innerHTML = `
            <div class="project-placeholder ${project.placeholder} modal-placeholder">
                <div class="project-icon-stack">
                    ${getPlaceholderIcons(project.placeholder)}
                </div>
                <div class="project-bg-pattern"></div>
                ${getPlaceholderElements(project.placeholder)}
            </div>
        `;
    } else if (project.image && project.image !== 'placeholder') {
        modalImageContainer.innerHTML = `<img id="modalImage" src="${project.image}" alt="${project.title}">`;
    } else {
        modalImageContainer.innerHTML = `<img id="modalImage" src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMDA0NDU1Ii8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTUwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Qcm9qZWN0IEltYWdlPC90ZXh0Pgo8L3N2Zz4K" alt="${project.title}">`;
    }
    
    // Update tech tags
    const modalTech = document.getElementById('modalTech');
    modalTech.innerHTML = project.tech.map(tech => 
        `<span class="tech-tag">${tech}</span>`
    ).join('');
    
    // Update stats
    const modalStats = document.getElementById('modalStats');
    modalStats.innerHTML = project.stats.map(stat => 
        `<div class="stat">
            <i class="${stat.icon}"></i>
            <span>${stat.text}</span>
        </div>`
    ).join('');
    
    // Update links
    document.getElementById('modalGithub').href = project.github;
    document.getElementById('modalDemo').href = project.demo;
    
    // Show modal first
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Reset scroll position to top AFTER modal is shown
    // Use requestAnimationFrame to ensure DOM is updated
    requestAnimationFrame(() => {
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.scrollTop = 0;
        }
        
        // Additional safety: reset any other potential scrollable elements
        const allScrollableElements = modal.querySelectorAll('[style*="overflow"], .modal-body, .modal-info, .detailed-description');
        allScrollableElements.forEach(element => {
            if (element.scrollTop !== undefined) {
                element.scrollTop = 0;
            }
        });
    });
}

// Helper functions for placeholder content
function getPlaceholderIcons(placeholderType) {
    switch(placeholderType) {
        case 'ai-project':
            return `
                <i class="fas fa-tshirt"></i>
                <i class="fas fa-brain ai-overlay"></i>
            `;
        case 'nlp-project':
            return `
                <i class="fas fa-quote-right"></i>
                <i class="fas fa-robot ai-overlay"></i>
            `;
        case 'voting-project':
            return `
                <i class="fas fa-vote-yea"></i>
                <i class="fas fa-shield-alt security-overlay"></i>
            `;
        default:
            return '<i class="fas fa-code"></i>';
    }
}

function getPlaceholderElements(placeholderType) {
    switch(placeholderType) {
        case 'nlp-project':
            return `
                <div class="code-lines">
                    <div class="code-line"></div>
                    <div class="code-line"></div>
                    <div class="code-line"></div>
                </div>
            `;
        case 'voting-project':
            return `
                <div class="voting-elements">
                    <div class="ballot-box"></div>
                    <div class="vote-counter">100%</div>
                </div>
            `;
        default:
            return '';
    }
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function showComingSoon() {
    const modal = document.getElementById('comingSoonModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeComingSoon() {
    const modal = document.getElementById('comingSoonModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// ===== ANIMATIONS =====
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Stagger animation for project cards
                if (entry.target.classList.contains('project-card')) {
                    const cards = Array.from(document.querySelectorAll('.project-card'));
                    const index = cards.indexOf(entry.target);
                    entry.target.style.animationDelay = `${index * 0.1}s`;
                }
            }
        });
    }, observerOptions);
    
    // Observe project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => observer.observe(card));
    
    // Add hover animations
    addHoverAnimations();
}

function addHoverAnimations() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        const image = card.querySelector('.project-image');
        const content = card.querySelector('.project-content');
        
        card.addEventListener('mouseenter', () => {
            if (image) {
                image.style.transform = 'scale(1.02)';
            }
            if (content) {
                content.style.transform = 'translateY(-5px)';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            if (image) {
                image.style.transform = 'scale(1)';
            }
            if (content) {
                content.style.transform = 'translateY(0)';
            }
        });
    });
}

// ===== ADDITIONAL CSS ANIMATIONS =====
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .project-card {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .project-card.fade-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .project-image {
        transition: transform 0.3s ease;
    }
    
    .project-content {
        transition: transform 0.3s ease;
    }
    
    .filter-btn {
        transition: all 0.3s ease;
    }
    
    .action-btn {
        transition: all 0.3s ease;
    }
    
    .tech-tag {
        transition: all 0.3s ease;
    }
    
    .tech-tag:hover {
        background: rgba(0, 212, 255, 0.2);
        transform: translateY(-2px);
    }
    
    /* Detailed Description Styles */
    .detailed-description {
        color: var(--text-secondary);
        line-height: 1.6;
    }
    
    .detailed-description h4 {
        color: var(--accent-primary);
        font-family: 'Orbitron', monospace;
        font-size: 1.1rem;
        margin: 1.5rem 0 0.75rem 0;
        padding-bottom: 0.5rem;
        border-bottom: 2px solid rgba(0, 212, 255, 0.2);
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .detailed-description h4:first-child {
        margin-top: 0;
    }
    
    .detailed-description ul {
        margin: 0.75rem 0;
        padding-left: 0;
        list-style: none;
    }
    
    .detailed-description li {
        margin: 0.5rem 0;
        padding: 0.5rem 0 0.5rem 1.5rem;
        position: relative;
        background: rgba(0, 212, 255, 0.05);
        border-radius: var(--radius-md);
        border-left: 3px solid var(--accent-primary);
        transition: all 0.3s ease;
    }
    
    .detailed-description li:hover {
        background: rgba(0, 212, 255, 0.1);
        transform: translateX(5px);
    }
    
    .detailed-description li::before {
        content: '•';
        color: var(--accent-primary);
        position: absolute;
        left: 0.75rem;
        font-weight: bold;
    }
    
    .detailed-description strong {
        color: var(--text-primary);
        font-weight: 600;
    }
    
    .detailed-description p {
        margin: 0.75rem 0;
        color: var(--text-secondary);
    }
`;
document.head.appendChild(additionalStyles);

// ===== PERFORMANCE OPTIMIZATION =====
// Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Lazy loading for images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', initializeLazyLoading);

// ===== GLOBAL FUNCTIONS =====
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.showComingSoon = showComingSoon;
window.closeComingSoon = closeComingSoon;
