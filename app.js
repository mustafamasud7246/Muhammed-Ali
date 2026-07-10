/* ==========================================================================
   INTERACTIVE PORTFOLIO LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. LIGHT / DARK THEME TOGGLE
    // -------------------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('svg');
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    // Set theme initially
    document.documentElement.setAttribute('data-theme', initialTheme);
    updateThemeIcon(initialTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            // Sun icon for dark mode (click to switch to light)
            themeIcon.innerHTML = `
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
            `;
            themeToggleBtn.setAttribute('aria-label', 'Switch to Light Mode');
        } else {
            // Moon icon for light mode (click to switch to dark)
            themeIcon.innerHTML = `
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
            `;
            themeToggleBtn.setAttribute('aria-label', 'Switch to Dark Mode');
        }
    }

    // -------------------------------------------------------------
    // 1.5. MOBILE NAVIGATION TOGGLE
    // -------------------------------------------------------------
    const menuToggleBtn = document.getElementById('menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (menuToggleBtn && navLinksContainer) {
        menuToggleBtn.addEventListener('click', () => {
            const isOpen = navLinksContainer.classList.toggle('open');
            
            if (isOpen) {
                menuToggleBtn.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
                `;
                menuToggleBtn.setAttribute('aria-label', 'Close Menu');
            } else {
                menuToggleBtn.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
                `;
                menuToggleBtn.setAttribute('aria-label', 'Open Menu');
            }
        });
        
        const navLinks = navLinksContainer.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('open');
                menuToggleBtn.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
                `;
                menuToggleBtn.setAttribute('aria-label', 'Open Menu');
            });
        });
    }

    // -------------------------------------------------------------
    // 2. EXPERIENCE FILTERING
    // -------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const experienceCards = document.querySelectorAll('.exp-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            experienceCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hide');
                    card.classList.add('show');
                } else {
                    card.classList.remove('show');
                    card.classList.add('hide');
                }
            });
        });
    });

    // -------------------------------------------------------------
    // 3. SKILLS ANIMATION ON SCROLL
    // -------------------------------------------------------------
    const skillSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth;
                });
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    
    if (skillSection) {
        skillObserver.observe(skillSection);
    }

    // -------------------------------------------------------------
    // 4. PRINT / PDF EXPORT HANDLER
    // -------------------------------------------------------------
    const printBtn = document.getElementById('print-cv');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // -------------------------------------------------------------
    // 5. SCROLL ACTIVE SECTION INDICATOR & BACK TO TOP
    // -------------------------------------------------------------
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollTopBtn = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        // Back to top visibility
        if (scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
        
        // Active navbar section
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // -------------------------------------------------------------
    // 7. SCROLL-REVEAL ANIMATION (IntersectionObserver)
    // -------------------------------------------------------------
    const revealTargets = document.querySelectorAll(
        '.glass-card, .edu-item, .volunteer-card, .cert-card, .feature-item, .skill-item, .section-header'
    );

    // Add reveal class to each target and stagger siblings
    revealTargets.forEach(el => {
        el.classList.add('reveal');
    });

    // Stagger siblings within the same parent container
    const parents = new Set([...revealTargets].map(el => el.parentElement));
    parents.forEach(parent => {
        const children = [...parent.querySelectorAll('.reveal')];
        children.forEach((child, i) => {
            child.style.transitionDelay = `${i * 0.07}s`;
        });
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => revealObserver.observe(el));

    // -------------------------------------------------------------
    // 6. CONTACT FORM SUBMISSION MOCKUP
    // -------------------------------------------------------------
    const contactForm = document.getElementById('portfolio-contact');
    const formStatus = document.getElementById('form-status');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple mockup validation
            if (!name || !email || !message) {
                showStatus('Please fill in all required fields.', 'error');
                return;
            }
            
            // Simulate API request
            showStatus('Sending message...', 'info');
            
            setTimeout(() => {
                showStatus(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
                contactForm.reset();
            }, 1500);
        });
    }
    
    function showStatus(msg, type) {
        formStatus.className = 'form-status'; // reset
        formStatus.textContent = msg;
        
        if (type === 'success') {
            formStatus.classList.add('success');
        } else if (type === 'error') {
            formStatus.classList.add('error');
        } else {
            formStatus.style.display = 'block';
            formStatus.style.background = 'var(--bg-secondary)';
            formStatus.style.color = 'var(--text-primary)';
            formStatus.style.border = '1px solid var(--border-color)';
        }
    }
});
