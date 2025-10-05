// Services JavaScript for SkillGrid

class ServiceManager {
    constructor() {
        this.services = {
            web_design: {
                title: "Web Design",
                icon: "fas fa-laptop-code",
                description: "Modern, responsive websites that drive results and enhance your online presence.",
                content: `
                    <h3>Professional Web Design Services</h3>
                    <p class="lead mb-4">We create stunning, user-friendly websites that not only look great but also perform exceptionally well in today's competitive digital landscape.</p>
                    
                    <div class="row mb-5">
                        <div class="col-md-6">
                            <h5><i class="fas fa-check-circle text-success me-2"></i>What We Offer</h5>
                            <ul class="feature-list">
                                <li>Responsive website design</li>
                                <li>E-commerce solutions</li>
                                <li>Content Management Systems</li>
                                <li>SEO optimization</li>
                                <li>Website maintenance</li>
                                <li>Performance optimization</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <h5><i class="fas fa-star text-warning me-2"></i>Our Process</h5>
                            <ul class="feature-list">
                                <li>Initial consultation & planning</li>
                                <li>Design mockups & wireframes</li>
                                <li>Development & coding</li>
                                <li>Testing & quality assurance</li>
                                <li>Launch & deployment</li>
                                <li>Ongoing support</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="alert alert-info">
                        <h6><i class="fas fa-info-circle me-2"></i>Why Choose Our Web Design?</h6>
                        <p class="mb-0">Our websites are built with modern technologies, optimized for search engines, and designed to convert visitors into customers. We focus on creating intuitive user experiences that drive engagement and results.</p>
                    </div>
                `
            },
            notes: {
                title: "Notes & Documentation",
                icon: "fas fa-sticky-note",
                description: "Comprehensive note-taking and documentation services for students and professionals.",
                content: `
                    <h3>Professional Notes & Documentation Services</h3>
                    <p class="lead mb-4">We provide high-quality note-taking and documentation services to help students, researchers, and professionals organize and present information effectively.</p>
                    
                    <div class="row mb-5">
                        <div class="col-md-6">
                            <h5><i class="fas fa-check-circle text-success me-2"></i>Academic Notes</h5>
                            <ul class="feature-list">
                                <li>Lecture notes and summaries</li>
                                <li>Research paper notes</li>
                                <li>Study guides and outlines</li>
                                <li>Exam preparation materials</li>
                                <li>Subject-specific notes</li>
                                <li>Revision materials</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <h5><i class="fas fa-briefcase text-primary me-2"></i>Professional Documentation</h5>
                            <ul class="feature-list">
                                <li>Meeting minutes and summaries</li>
                                <li>Project documentation</li>
                                <li>Process manuals</li>
                                <li>Training materials</li>
                                <li>Technical documentation</li>
                                <li>Policy and procedure guides</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="alert alert-success">
                        <h6><i class="fas fa-graduation-cap me-2"></i>Academic Excellence</h6>
                        <p class="mb-0">Our academic notes are created by subject matter experts and follow best practices for learning and retention. Perfect for students at all levels.</p>
                    </div>
                `
            },
            content_writing: {
                title: "Content Writing",
                icon: "fas fa-pen-fancy",
                description: "Engaging, SEO-optimized content that captivates your audience and drives engagement.",
                content: `
                    <h3>Professional Content Writing Services</h3>
                    <p class="lead mb-4">We create compelling, SEO-optimized content that engages your audience, builds authority, and drives conversions for your business.</p>
                    
                    <div class="row mb-5">
                        <div class="col-md-6">
                            <h5><i class="fas fa-check-circle text-success me-2"></i>Content Types</h5>
                            <ul class="feature-list">
                                <li>Blog posts and articles</li>
                                <li>Website content</li>
                                <li>Product descriptions</li>
                                <li>Email newsletters</li>
                                <li>Social media content</li>
                                <li>Press releases</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <h5><i class="fas fa-search text-info me-2"></i>SEO & Marketing</h5>
                            <ul class="feature-list">
                                <li>Keyword research & optimization</li>
                                <li>Content strategy development</li>
                                <li>Meta descriptions & titles</li>
                                <li>Internal linking optimization</li>
                                <li>Content performance tracking</li>
                                <li>Conversion-focused writing</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="alert alert-warning">
                        <h6><i class="fas fa-chart-line me-2"></i>Results-Driven Content</h6>
                        <p class="mb-0">Our content is designed to rank well in search engines while providing genuine value to your readers. We focus on creating content that converts visitors into customers.</p>
                    </div>
                `
            },
            translation: {
                title: "Translation Services",
                icon: "fas fa-language",
                description: "Professional translation services in multiple languages with cultural accuracy.",
                content: `
                    <h3>Professional Translation Services</h3>
                    <p class="lead mb-4">We provide accurate, culturally-sensitive translations in multiple languages, ensuring your message reaches global audiences effectively.</p>
                    
                    <div class="row mb-5">
                        <div class="col-md-6">
                            <h5><i class="fas fa-check-circle text-success me-2"></i>Languages We Support</h5>
                            <ul class="feature-list">
                                <li>Spanish (Latin American & European)</li>
                                <li>French (Canadian & European)</li>
                                <li>German</li>
                                <li>Italian</li>
                                <li>Portuguese</li>
                                <li>Chinese (Simplified & Traditional)</li>
                                <li>Japanese</li>
                                <li>Korean</li>
                                <li>Arabic</li>
                                <li>Hindi</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <h5><i class="fas fa-file-alt text-primary me-2"></i>Document Types</h5>
                            <ul class="feature-list">
                                <li>Business documents</li>
                                <li>Marketing materials</li>
                                <li>Technical manuals</li>
                                <li>Legal documents</li>
                                <li>Website content</li>
                                <li>Academic papers</li>
                                <li>Medical documents</li>
                                <li>Financial reports</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="alert alert-info">
                        <h6><i class="fas fa-globe me-2"></i>Cultural Sensitivity</h6>
                        <p class="mb-0">Our translators are native speakers who understand cultural nuances and local customs, ensuring your content resonates with target audiences worldwide.</p>
                    </div>
                `
            },
            counselling: {
                title: "Professional Counselling",
                icon: "fas fa-heart",
                description: "Professional counselling services to support your mental health and personal growth.",
                content: `
                    <h3>Professional Counselling Services</h3>
                    <p class="lead mb-4">We provide compassionate, professional counselling services to support your mental health, personal growth, and overall well-being.</p>
                    
                    <div class="row mb-5">
                        <div class="col-md-6">
                            <h5><i class="fas fa-check-circle text-success me-2"></i>Areas of Support</h5>
                            <ul class="feature-list">
                                <li>Anxiety and stress management</li>
                                <li>Depression and mood disorders</li>
                                <li>Relationship counselling</li>
                                <li>Career guidance</li>
                                <li>Grief and loss support</li>
                                <li>Personal development</li>
                                <li>Trauma therapy</li>
                                <li>Addiction recovery</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <h5><i class="fas fa-users text-primary me-2"></i>Our Approach</h5>
                            <ul class="feature-list">
                                <li>Confidential and safe environment</li>
                                <li>Evidence-based therapies</li>
                                <li>Personalized treatment plans</li>
                                <li>Online and in-person sessions</li>
                                <li>Licensed professionals</li>
                                <li>Ongoing support</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="alert alert-success">
                        <h6><i class="fas fa-shield-alt me-2"></i>Confidentiality & Trust</h6>
                        <p class="mb-0">Your privacy and well-being are our top priorities. All sessions are confidential, and we create a safe, non-judgmental space for healing and growth.</p>
                    </div>
                `
            },
            logo_poster_design: {
                title: "Logo & Poster Design",
                icon: "fas fa-palette",
                description: "Creative and memorable designs that represent your brand and message effectively.",
                content: `
                    <h3>Creative Logo & Poster Design Services</h3>
                    <p class="lead mb-4">We create stunning, memorable designs that capture your brand essence and communicate your message effectively to your target audience.</p>
                    
                    <div class="row mb-5">
                        <div class="col-md-6">
                            <h5><i class="fas fa-check-circle text-success me-2"></i>Logo Design Services</h5>
                            <ul class="feature-list">
                                <li>Brand identity development</li>
                                <li>Logo design and variations</li>
                                <li>Brand style guides</li>
                                <li>Logo animation</li>
                                <li>Print-ready files</li>
                                <li>Digital format files</li>
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <h5><i class="fas fa-image text-primary me-2"></i>Poster & Print Design</h5>
                            <ul class="feature-list">
                                <li>Event posters and flyers</li>
                                <li>Marketing materials</li>
                                <li>Business cards</li>
                                <li>Brochures and pamphlets</li>
                                <li>Banner designs</li>
                                <li>Social media graphics</li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="alert alert-warning">
                        <h6><i class="fas fa-paint-brush me-2"></i>Creative Excellence</h6>
                        <p class="mb-0">Our designs are not just visually appealing but strategically crafted to resonate with your audience and achieve your marketing goals. We ensure your brand stands out in a crowded marketplace.</p>
                    </div>
                `
            }
        };
        
        this.currentService = this.getServiceFromURL();
        this.init();
    }

    getServiceFromURL() {
        const path = window.location.pathname;
        const serviceMatch = path.match(/\/services\/(.+)/);
        return serviceMatch ? serviceMatch[1] : null;
    }

    init() {
        if (this.currentService && this.services[this.currentService]) {
            this.loadService(this.currentService);
        } else {
            this.loadAllServices();
        }
    }

    loadService(serviceKey) {
        const service = this.services[serviceKey];
        
        // Update page title
        document.getElementById('pageTitle').textContent = `${service.title} - SkillGrid`;
        
        // Update hero section
        document.getElementById('serviceIcon').innerHTML = `<i class="${service.icon} fa-3x"></i>`;
        document.getElementById('serviceTitle').textContent = service.title;
        document.getElementById('serviceDescription').textContent = service.description;
        
        // Load service content
        document.getElementById('serviceContent').innerHTML = service.content;
        
        // Load related services
        this.loadRelatedServices(serviceKey);
    }

    loadAllServices() {
        document.getElementById('pageTitle').textContent = 'All Services - SkillGrid';
        document.getElementById('serviceTitle').textContent = 'Our Services';
        document.getElementById('serviceDescription').textContent = 'Comprehensive solutions for all your professional needs';
        
        const content = `
            <h3>Complete Service Portfolio</h3>
            <p class="lead mb-4">SkillGrid offers a comprehensive range of professional services designed to meet all your business and personal needs.</p>
            
            <div class="row g-4">
                ${Object.entries(this.services).map(([key, service]) => `
                    <div class="col-md-6">
                        <div class="card h-100">
                            <div class="card-body">
                                <div class="text-center mb-3">
                                    <i class="${service.icon} fa-2x text-primary"></i>
                                </div>
                                <h5 class="card-title">${service.title}</h5>
                                <p class="card-text">${service.description}</p>
                                <a href="/services/${key}" class="btn btn-primary">Learn More</a>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        document.getElementById('serviceContent').innerHTML = content;
    }

    loadRelatedServices(currentServiceKey) {
        const relatedServices = Object.entries(this.services)
            .filter(([key]) => key !== currentServiceKey)
            .slice(0, 3);
        
        const content = relatedServices.map(([key, service]) => `
            <div class="col-md-4">
                <div class="service-card">
                    <div class="service-icon">
                        <i class="${service.icon}"></i>
                    </div>
                    <h4>${service.title}</h4>
                    <p>${service.description}</p>
                    <a href="/services/${key}" class="btn btn-primary">Learn More</a>
                </div>
            </div>
        `).join('');
        
        document.getElementById('relatedServices').innerHTML = content;
    }
}

// Initialize service manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ServiceManager();
}); 