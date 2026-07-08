document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // DOM ELEMENTS
    // ==========================================================================
    const header = document.getElementById('myHeader');
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const cursorGlow = document.getElementById('cursorGlow');
    const btnCopyEmail = document.getElementById('btnCopyEmail');
    const copyEmailIcon = document.getElementById('copyEmailIcon');
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const typedTextSpan = document.querySelector('.typed-text');

    // ==========================================================================
    // MOBILE NAVIGATION
    // ==========================================================================
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileToggle && navMenu) {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // ==========================================================================
    // HEADER SCROLL EFFECT
    // ==========================================================================
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // THEME TOGGLE (DARK / LIGHT)
    // ==========================================================================
    // Check local storage for saved theme preference, default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        document.body.classList.remove('light-theme');
        themeIcon.className = 'fa-solid fa-moon';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const isLight = document.body.classList.contains('light-theme');
            
            // Toggle icon
            themeIcon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            
            // Save preference
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
            
            // Animate transition effect
            themeToggle.style.transform = 'scale(0.9)';
            setTimeout(() => {
                themeToggle.style.transform = 'scale(1)';
            }, 100);
        });
    }

    // ==========================================================================
    // MOUSE CURSOR GLOW EFFECT (DESKTOP ONLY)
    // ==========================================================================
    if (window.innerWidth > 768 && cursorGlow) {
        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth follow animation using requestAnimationFrame
        const animateGlow = () => {
            const dx = mouseX - glowX;
            const dy = mouseY - glowY;
            
            // Simple interpolation (lerp)
            glowX += dx * 0.1;
            glowY += dy * 0.1;
            
            cursorGlow.style.left = `${glowX}px`;
            cursorGlow.style.top = `${glowY}px`;
            
            requestAnimationFrame(animateGlow);
        };
        
        animateGlow();
    } else if (cursorGlow) {
        cursorGlow.style.display = 'none';
    }

    // ==========================================================================
    // TYPING ANIMATION IN HERO SECTION
    // ==========================================================================
    const roles = ["Backend Developer", "Java Developer", "REST API Developer", "IT Student"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeRole = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typedTextSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deletion
        } else {
            typedTextSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 150; // normal typing
        }

        if (!isDeleting && charIndex === currentRole.length) {
            // Wait before starting deletion
            isDeleting = true;
            typingSpeed = 2000; // pause at completion
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // pause before next role
        }

        setTimeout(typeRole, typingSpeed);
    };

    if (typedTextSpan) {
        setTimeout(typeRole, 1000);
    }

    // ==========================================================================
    // ACTIVE NAVIGATION LINKS INTERSECTION OBSERVER
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.35 // Trigger when section is 35% visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // ==========================================================================
    // EMAIL COPY TO CLIPBOARD
    // ==========================================================================
    if (btnCopyEmail) {
        btnCopyEmail.addEventListener('click', () => {
            const emailText = "bhagyachowdary2@gmail.com";
            
            navigator.clipboard.writeText(emailText).then(() => {
                // Change UI state to copied
                btnCopyEmail.innerHTML = '<i class="fa-solid fa-circle-check" id="copyEmailIcon"></i> Copied!';
                btnCopyEmail.style.backgroundColor = 'var(--accent-green)';
                btnCopyEmail.style.color = '#ffffff';
                
                // Revert state after 2 seconds
                setTimeout(() => {
                    btnCopyEmail.innerHTML = '<i class="fa-regular fa-copy" id="copyEmailIcon"></i> Copy';
                    btnCopyEmail.style.backgroundColor = '';
                    btnCopyEmail.style.color = '';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });
    }

    // ==========================================================================
    // CONTACT FORM INTERACTIVE SUBMISSION
    // ==========================================================================
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const submitText = submitBtn.querySelector('span');
            const submitIcon = submitBtn.querySelector('i');
            
            // Disable button and show loading spinner
            submitBtn.disabled = true;
            submitText.textContent = "Sending...";
            submitIcon.className = "fa-solid fa-spinner fa-spin";
            
            // Simulate API Request delay
            setTimeout(() => {
                // Reset form
                contactForm.reset();
                
                // Re-enable button
                submitBtn.disabled = false;
                submitText.textContent = "Send Message";
                submitIcon.className = "fa-regular fa-paper-plane";
                
                // Show Success status message
                formStatus.textContent = "Message sent successfully! Thank you for reaching out.";
                formStatus.className = "form-status success";
                
                // Fade out message after 5 seconds
                setTimeout(() => {
                    formStatus.style.opacity = '0';
                    setTimeout(() => {
                        formStatus.className = "form-status";
                        formStatus.style.opacity = '1';
                        formStatus.textContent = "";
                    }, 500);
                }, 5000);
            }, 1500);
        });
    }

    // ==========================================================================
    // INTERSECTION OBSERVER FOR CONTENT FADE-IN REVEAL
    // ==========================================================================
    const revealItems = document.querySelectorAll('.card-glow, .timeline-item, .skills-list, .section-header');
    
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, revealObserverOptions);

    revealItems.forEach(item => {
        // Add reveal initial class dynamically via JavaScript to support non-JS graceful degradation
        item.classList.add('reveal-item');
        revealObserver.observe(item);
    });
});

// Append CSS styles dynamically for scroll reveals to avoid layout shifts if JS is disabled
const revealStyles = document.createElement('style');
revealStyles.textContent = `
    .reveal-item {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .reveal-item.revealed {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(revealStyles);
