class CustomFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.render();
    }

    render() {
        this.innerHTML = `
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                footer {
                    background: linear-gradient(to right, #2D3748, #1A202C);
                    color: #CBD5E0;
                    padding: 4rem 0 2rem;
                    margin-top: auto;
                }
                
                .footer-container {
                    max-width: 1280px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }
                
                .footer-content {
                    display: grid;
                    grid-template-columns: repeat(1, 1fr);
                    gap: 3rem;
                    margin-bottom: 3rem;
                }
                
                @media (min-width: 768px) {
                    .footer-content {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }
                
                .footer-section h3 {
                    color: white;
                    font-size: 1.25rem;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                    position: relative;
                    padding-bottom: 0.75rem;
                }
                
                .footer-section h3::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 50px;
                    height: 3px;
                    background: linear-gradient(to right, #D4AF37, #2C5282);
                    border-radius: 2px;
                }
                
                .footer-logo {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    margin-bottom: 1rem;
                    text-decoration: none;
                }
                
                .footer-logo-icon {
                    width: 48px;
                    height: 48px;
                    background: linear-gradient(135deg, #D4AF37, #2C5282);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .footer-logo-text {
                    font-family: 'Playfair Display', serif;
                    font-size: 1.5rem;
                    font-weight: 700;
                    background: linear-gradient(to right, #D4AF37, #2C5282);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }
                
                .footer-description {
                    line-height: 1.6;
                    margin-bottom: 2rem;
                    color: #A0AEC0;
                }
                
                .footer-links {
                    list-style: none;
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                
                .footer-links a {
                    color: #CBD5E0;
                    text-decoration: none;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.3s ease;
                    padding: 0.5rem 0;
                }
                
                .footer-links a:hover {
                    color: #D4AF37;
                    transform: translateX(5px);
                }
                
                .social-links {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1.5rem;
                }
                
                .social-link {
                    width: 40px;
                    height: 40px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #CBD5E0;
                    text-decoration: none;
                    transition: all 0.3s ease;
                }
                
                .social-link:hover {
                    background: linear-gradient(135deg, #D4AF37, #2C5282);
                    color: white;
                    transform: translateY(-3px);
                }
                
                .contact-info {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                
                .contact-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                
                .contact-icon {
                    width: 40px;
                    height: 40px;
                    background: rgba(212, 175, 55, 0.1);
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                
                .footer-bottom {
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    padding-top: 2rem;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1rem;
                    text-align: center;
                }
                
                @media (min-width: 640px) {
                    .footer-bottom {
                        flex-direction: row;
                        justify-content: space-between;
                        text-align: left;
                    }
                }
                
                .copyright {
                    color: #A0AEC0;
                    font-size: 0.875rem;
                }
                
                .footer-bottom-links {
                    display: flex;
                    gap: 1.5rem;
                }
                
                .footer-bottom-links a {
                    color: #CBD5E0;
                    text-decoration: none;
                    font-size: 0.875rem;
                    transition: color 0.3s ease;
                }
                
                .footer-bottom-links a:hover {
                    color: #D4AF37;
                }
                
                .whatsapp-float {
                    position: fixed;
                    bottom: 2rem;
                    right: 2rem;
                    width: 60px;
                    height: 60px;
                    background: linear-gradient(135deg, #25D366, #128C7E);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    text-decoration: none;
                    box-shadow: 0 4px 20px rgba(37, 211, 102, 0.3);
                    z-index: 1000;
                    animation: float 3s ease-in-out infinite;
                }
                
                .whatsapp-float:hover {
                    transform: scale(1.1);
                    box-shadow: 0 6px 30px rgba(37, 211, 102, 0.4);
                }
                
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                
                @media (max-width: 640px) {
                    .whatsapp-float {
                        bottom: 1rem;
                        right: 1rem;
                        width: 50px;
                        height: 50px;
                    }
                }
            </style>
            
            <footer>
                <div class="footer-container">
                    <div class="footer-content">
                        <div class="footer-section">
                            <a href="index.html" class="footer-logo">
                                <div class="footer-logo-icon">
                                    <i data-feather="home"></i>
                                </div>
                                <span class="footer-logo-text">Hollywood Interior UG</span>
                            </a>
                            <p class="footer-description">
                                Uganda's premier painting specialists, transforming homes and commercial spaces with professional, elegant finishes. Serving clients across Uganda with excellence and attention to detail.
                            </p>
                            <div class="social-links">
                                <a href="https://facebook.com/hollywoodinteriorug" target="_blank" rel="noopener" class="social-link" aria-label="Facebook">
                                    <i data-feather="facebook"></i>
                                </a>
                                <a href="https://instagram.com/hollywoodinteriorug" target="_blank" rel="noopener" class="social-link" aria-label="Instagram">
                                    <i data-feather="instagram"></i>
                                </a>
                                <a href="https://twitter.com/hollywoodinteriorug" target="_blank" rel="noopener" class="social-link" aria-label="Twitter">
                                    <i data-feather="twitter"></i>
                                </a>
                                <a href="https://linkedin.com/company/hollywoodinteriorug" target="_blank" rel="noopener" class="social-link" aria-label="LinkedIn">
                                    <i data-feather="linkedin"></i>
                                </a>
                            </div>
                        </div>
                        
                        <div class="footer-section">
                            <h3>Quick Links</h3>
                            <ul class="footer-links">
                                <li><a href="index.html"><i data-feather="chevron-right"></i> Home</a></li>
                                <li><a href="index.html#about"><i data-feather="chevron-right"></i> About Us</a></li>
                                <li><a href="index.html#services"><i data-feather="chevron-right"></i> Services</a></li>
                                <li><a href="index.html#gallery"><i data-feather="chevron-right"></i> Gallery</a></li>
                                <li><a href="index.html#contact"><i data-feather="chevron-right"></i> Contact</a></li>
                            </ul>
                        </div>
                        
                        <div class="footer-section">
                            <h3>Contact Info</h3>
                            <div class="contact-info">
                                <div class="contact-item">
                                    <div class="contact-icon">
                                        <i data-feather="phone"></i>
                                    </div>
                                    <div>
                                            <p style="color: white; font-weight: 600;">Phone</p>
                                            <p style="color: #CBD5E0;"><a href="tel:+256708192360" style="color: #CBD5E0; text-decoration: none;">+256 708 192360</a></p>
                                        </div>
                                </div>
                                
                                <div class="contact-item">
                                    <div class="contact-icon">
                                        <i data-feather="mail"></i>
                                    </div>
                                    <div>
                                        <p style="color: white; font-weight: 600;">Email</p>
                                        <p style="color: #CBD5E0;"><a href="mailto:hollywoodinteriroug@gmail.com" style="color: #CBD5E0; text-decoration: none;">hollywoodinteriroug@gmail.com</a></p>
                                    </div>
                                </div>
                                
                                <div class="contact-item">
                                    <div class="contact-icon">
                                        <i data-feather="map-pin"></i>
                                    </div>
                                    <div>
                                        <p style="color: white; font-weight: 600;">Location</p>
                                        <p style="color: #CBD5E0;">Bulenga Kampala</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="footer-bottom">
                        <p class="copyright">© 2026 Hollywood Interior UG. All rights reserved. Developed by Turnels.</p>
                        <div class="footer-bottom-links">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">Sitemap</a>
                        </div>
                    </div>
                </div>
                
                <a href="https://wa.me/256708192360" target="_blank" class="whatsapp-float" aria-label="Chat on WhatsApp">
                    <i data-feather="message-circle"></i>
                </a>
            </footer>
        `;
        
        // Trigger feather icon replacement after render
        setTimeout(() => {
            if (typeof feather !== 'undefined') {
                feather.replace();
            }
        }, 100);
    }
}

customElements.define('custom-footer', CustomFooter);