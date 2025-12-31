document.addEventListener('DOMContentLoaded', function() {
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error('GSAP is not loaded. Please include GSAP CDN in your HTML.');
        return;
    }
    
    console.log('GSAP loaded successfully');
    
    const navPills = document.querySelectorAll('.nav-pill');
    const sections = document.querySelectorAll('.section');
    
    // Initial navbar animation
    gsap.set('.navbar', { opacity: 0, y: -20 });
    gsap.to('.navbar', { opacity: 1, y: 0, duration: 1, delay: 0.5 });
    
    // Initialize home section animation on load
    setTimeout(() => {
        animateHomeSection();
    }, 500); // Reduced timeout
    
    // Setup skills dropdown functionality
    setupSkillsDropdown();
    
    // Navigation click handlers
    navPills.forEach(pill => {
        pill.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            console.log('Navigating to:', targetSection);
            
            // Update active states
            navPills.forEach(p => p.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            this.classList.add('active');
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.classList.add('active');
                // Animate the section
                animateSection(targetSection);
            }
        });
    });
    
    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            gsap.to(submitBtn, {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                onComplete: function() {
                    submitBtn.textContent = 'Message Sent!';
                    submitBtn.style.background = 'linear-gradient(135deg, #00b894, #00a085)';
                    
                    setTimeout(() => {
                        submitBtn.textContent = originalText;
                        submitBtn.style.background = 'linear-gradient(135deg, #74b9ff, #0984e3)';
                        contactForm.reset();
                    }, 2000);
                }
            });
        });
    }
    
    // Setup skills dropdown functionality
    function setupSkillsDropdown() {
        const skillHeaders = document.querySelectorAll('.skill-header');
        console.log('Found skill headers:', skillHeaders.length);
        
        skillHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const category = header.dataset.category;
                const skillItems = document.getElementById(category);
                const skillCategory = header.parentElement;
                const dropdownIcon = header.querySelector('.dropdown-icon');
                
                if (!skillItems) {
                    console.warn('Skill items not found for category:', category);
                    return;
                }
                
                // Toggle collapsed state
                skillCategory.classList.toggle('collapsed');
                
                if (skillItems.classList.contains('expanded')) {
                    // Collapse
                    skillItems.classList.remove('expanded');
                    skillItems.classList.add('collapsed');
                    
                    // Animate skill tags out
                    const skillTags = skillItems.querySelectorAll('.skill-tag');
                    gsap.to(skillTags, {
                        opacity: 0,
                        y: -10,
                        scale: 0.9,
                        duration: 0.3,
                        stagger: 0.02
                    });
                } else {
                    // Expand
                    skillItems.classList.add('expanded');
                    skillItems.classList.remove('collapsed');
                    
                    // Animate skill tags in
                    setTimeout(() => {
                        const skillTags = skillItems.querySelectorAll('.skill-tag');
                        gsap.fromTo(skillTags, {
                            opacity: 0,
                            y: 10,
                            scale: 0.9
                        }, {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            duration: 0.5,
                            stagger: 0.05,
                            ease: "back.out(1.7)"
                        });
                    }, 100);
                }
            });
        });
    }
    
    // Section animation functions
    function animateSection(sectionName) {
        const section = document.getElementById(sectionName);
        if (!section) {
            console.warn('Section not found:', sectionName);
            return;
        }
        
        const cards = section.querySelectorAll('.card, .project-card, .contact-card, .contact-form-section');
        const sectionTitle = section.querySelector('.section-title');
        
        console.log('Animating section:', sectionName, 'with', cards.length, 'cards');
        
        // Reset all animations
        gsap.set(cards, { opacity: 0, y: 50, x: 0 });
        if (sectionTitle) {
            gsap.set(sectionTitle, { opacity: 0, y: 30 });
        }
        
        switch(sectionName) {
            case 'home':
                animateHomeSection();
                break;
            case 'projects':
                animateProjectsSection(cards, sectionTitle);
                break;
            case 'contact':
                animateContactSection(cards, sectionTitle);
                break;
        }
    }
    
    function animateHomeSection() {
        console.log('Animating home section');
        
        // Get specific cards - using more flexible selectors
        const introCard = document.querySelector('#home .intro-card') || document.querySelector('.intro-card');
        const quoteCard = document.querySelector('#home .quote-card') || document.querySelector('.quote-card');
        const experienceCard = document.querySelector('#home .experience-card') || document.querySelector('.experience-card');
        const imageCard = document.querySelector('#home .image-card') || document.querySelector('.image-card');
        const skillsCard = document.querySelector('#home .skills-card') || document.querySelector('.skills-card');
        const techCard = document.querySelector('#home .tech-card') || document.querySelector('.tech-card');
        const profileCard = document.querySelector('#home .profile-card') || document.querySelector('.profile-card');
        const badgeCard = document.querySelector('#home .badge-card') || document.querySelector('.badge-card');
        
        // Log which cards were found
        console.log('Cards found:', {
            intro: !!introCard,
            quote: !!quoteCard,
            experience: !!experienceCard,
            image: !!imageCard,
            skills: !!skillsCard,
            tech: !!techCard,
            profile: !!profileCard,
            badge: !!badgeCard
        });
        
        // Group cards by animation direction
        const fromLeft = [introCard, quoteCard].filter(card => card);      // Who am I + Quote from LEFT
        const fromRight = [skillsCard].filter(card => card);               // Skills from RIGHT
        const fromBottom = [experienceCard, imageCard].filter(card => card); // Experience + Image from BOTTOM
        const stayInPlace = [techCard, profileCard, badgeCard].filter(card => card); // Tech cards stay in place
        
        // Reset all positions and opacity
        if (fromLeft.length > 0) {
            gsap.set(fromLeft, { opacity: 0, x: -400, y: 0 }); // From FAR LEFT
        }
        if (fromRight.length > 0) {
            gsap.set(fromRight, { opacity: 0, x: 400, y: 0 }); // From FAR RIGHT
        }
        if (fromBottom.length > 0) {
            gsap.set(fromBottom, { opacity: 0, x: 0, y: 300 }); // From FAR BOTTOM
        }
        if (stayInPlace.length > 0) {
            gsap.set(stayInPlace, { opacity: 0, scale: 0.6, x: 0, y: 0 }); // Stay in place, just fade + scale
        }
        
        // Create timeline for coordinated animations
        const tl = gsap.timeline();
        
        // Animate cards with staggered timing
        
        // From LEFT (Who am I + Quote card)
        if (fromLeft.length > 0) {
            tl.to(fromLeft, {
                opacity: 1,
                x: 0,
                duration: 0.9,
                stagger: 0.15,
                ease: "power2.out"
            }, 0.2);
        }
        
        // From RIGHT (Skills card)
        if (fromRight.length > 0) {
            tl.to(fromRight, {
                opacity: 1,
                x: 0,
                duration: 0.9,
                ease: "power2.out"
            }, 0.4);
        }
        
        // From BOTTOM (Experience + Image card)
        if (fromBottom.length > 0) {
            tl.to(fromBottom, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                stagger: 0.1,
                ease: "power2.out"
            }, 0.6);
        }
        
        // Stay in place cards (fade + scale effect)
        if (stayInPlace.length > 0) {
            tl.to(stayInPlace, {
                opacity: 1,
                scale: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: "back.out(0)"
            }, 0.8);
        }
        
        console.log('Home animation timeline started with new directions');
    }
    
    function animateProjectsSection(cards, sectionTitle) {
        // Animate title first
        if (sectionTitle) {
            gsap.to(sectionTitle, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });
        }
        
        // Animate project cards from left
        gsap.set(cards, { opacity: 0, x: -50 });
        cards.forEach((card, index) => {
            if (!card.classList.contains('section-title')) {
                gsap.to(card, {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    delay: 0.3 + (index * 0.2),
                    ease: "power2.out"
                });
            }
        });
    }
    
    function animateContactSection(cards, sectionTitle) {
        // Animate title first
        if (sectionTitle) {
            gsap.to(sectionTitle, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });
        }
        
        // Animate contact cards and form
        cards.forEach((card, index) => {
            if (!card.classList.contains('section-title')) {
                gsap.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    delay: 0.3 + (index * 0.15),
                    ease: "power2.out"
                });
            }
        });
    }
    
    // Add hover effects for cards
    const allCards = document.querySelectorAll('.card, .project-card, .contact-card');
    allCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, { scale: 1.02, duration: 0.3, ease: "power2.out" });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
    });
    
    // Add click effects for contact cards
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add click animation
            gsap.to(this, {
                scale: 0.95,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                ease: "power2.out"
            });
            
            // Handle different contact card clicks
            if (this.classList.contains('email-card')) {
                window.location.href = 'mailto:svivek1204@gmail.com';
            } else if (this.classList.contains('github-card')) {
                window.open('https://github.com/vivek-1204', '_blank');
            } else if (this.classList.contains('linkedin-card')) {
                window.open('https://www.linkedin.com/in/vivekananda-sannakki/', '_blank');
            }
        });
    });
    
    // Debug: Log when script finishes loading
    console.log('Animation script loaded successfully');
});
        

