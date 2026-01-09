class CustomNavigation extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
        this.setupEventListeners();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                nav {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    z-index: 1000;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                }
                
                .nav-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }
                
                .nav-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 0;
                }
                
                .logo {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    text-decoration: none;
                    color: inherit;
                    font-weight: bold;
                }
                
                .logo-icon {
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, #D4AF37, #2C5282);
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .logo-text {
                    font-family: 'Playfair Display', serif;
                    font-size: 1.5rem;
                    font-weight: 700;
                    background: linear-gradient(to right, #D4AF37, #2C5282);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }
                
                .nav-links {
                    display: flex;
                    gap: 2rem;
                    align-items: center;
                }
                
                .nav-link {
                    text-decoration: none;
                    color: #2D3748;
                    font-weight: 500;
                    padding: 0.5rem 1rem;
                    border-radius: 0.5rem;
                    transition: all 0.3s ease;
                    position: relative;
                }
                
                .nav-link:hover {
                    color: #2C5282;
                    background: rgba(44, 82, 130, 0.1);
                }
                
                .nav-link.active {
                    color: #2C5282;
                    font-weight: 600;
                }
                
                .nav-link.active::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 1rem;
                    right: 1rem;
                    height: 2px;
                    background: linear-gradient(to right, #D4AF37, #2C5282);
                    border-radius: 1px;
                }
                
                .cta-button {
                    background: linear-gradient(to right, #2C5282, #3B82F6);
                    color: white;
                    padding: 0.75rem 1.5rem;
                    border-radius: 0.5rem;
                    text-decoration: none;
                    font-weight: 600;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                
                .cta-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 20px rgba(44, 82, 130, 0.3);
                }
                
                .mobile-menu-button {
                    display: none;
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 0.5rem;
                    color: #2D3748;
                }
                
                .mobile-menu {
                    display: none;
                    background: white;
                    border-top: 1px solid #E2E8F0;
                    padding: 1rem;
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }
                
                .mobile-menu.active {
                    display: block;
                    animation: slideDown 0.3s ease;
                }
                
                .mobile-links {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
                
                .mobile-link {
                    display: block;
                    padding: 0.75rem 1rem;
                    text-decoration: none;
                    color: #2D3748;
                    border-radius: 0.5rem;
                    transition: all 0.3s ease;
                }
                
                .mobile-link:hover {
                    background: rgba(44, 82, 130, 0.1);
                    color: #2C5282;
                }
                
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @media (max-width: 768px) {
                    .nav-links {
                        display: none;
                    }
                    
                    .mobile-menu-button {
                        display: block;
                    }
                    
                    .logo-text {
                        font-size: 1.25rem;
                    }
                }
                
                @media (max-width: 640px) {
                    .cta-button {
                        padding: 0.5rem 1rem;
                        font-size: 0.875rem;
                    }
                }
            </style>
            
            <nav class="bg-transparent">
                <div class="nav-container">
                    <div class="nav-content">
                        <a href="index.html" class="logo">
                            <div class="logo-icon">
                                <i data-feather="home"></i>
                            </div>
                            <span class="logo-text">Hollywood Interior UG</span>
                        </a>
                        
                        <div class="nav-links">
                            <a href="index.html#about" class="nav-link">About</a>
                            <a href="index.html#services" class="nav-link">Services</a>
                            <a href="index.html#gallery" class="nav-link">Gallery</a>
                            <a href="index.html#contact" class="nav-link">Contact</a>
                            <a href="index.html#contact" class="cta-button">
                                <i data-feather="phone"></i>
                                Call Now
                            </a>
                        </div>
                        
                        <button class="mobile-menu-button">
                            <i data-feather="menu"></i>
                        </button>
                    </div>
                    
                    <div class="mobile-menu">
                        <div class="mobile-links">
                            <a href="index.html#about" class="mobile-link">About</a>
                            <a href="index.html#services" class="mobile-link">Services</a>
                            <a href="index.html#gallery" class="mobile-link">Gallery</a>
                            <a href="index.html#contact" class="mobile-link">Contact</a>
                            <a href="index.html#contact" class="mobile-link cta-button" style="margin-top: 0.5rem;">
                                <i data-feather="phone"></i>
                                Call Now
                            </a>
                        </div>
                    </div>
                </div>
            </nav>
        `;
        
        // Trigger feather icon replacement after render
        setTimeout(() => {
            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        }, 100);
    }

    setupEventListeners() {
        const menuButton = this.shadowRoot.querySelector('.mobile-menu-button');
        const mobileMenu = this.shadowRoot.querySelector('.mobile-menu');
        
        if (menuButton && mobileMenu) {
            menuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('active');
                const icon = menuButton.querySelector('i');
                if (icon) {
                    if (mobileMenu.classList.contains('active')) {
                        icon.setAttribute('data-feather', 'x');
                    } else {
                        icon.setAttribute('data-feather', 'menu');
                    }
                    feather.replace();
                }
            });
        }
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.contains(e.target) && mobileMenu) {
                mobileMenu.classList.remove('active');
                const icon = menuButton?.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-feather', 'menu');
                    feather.replace();
                }
            }
        });
        
        // Close mobile menu when clicking a link
        const mobileLinks = this.shadowRoot.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu?.classList.remove('active');
                const icon = menuButton?.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-feather', 'menu');
                    feather.replace();
                }
            });
        });
    }
}

customElements.define('custom-navigation', CustomNavigation);