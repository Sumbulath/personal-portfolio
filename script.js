document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       DYNAMIC TYPING EFFECT
       ========================================= */
    const textRoles = [
        "Digital Marketer",
        "WordPress Dev",
        "Shopify Expert",
        "SEO Specialist"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    const typingTextElement = document.querySelector('.typing-text');

    function type() {
        if (!typingTextElement) return;

        const currentRole = textRoles[roleIndex];
        
        if (isDeleting) {
            typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let dynamicDelay = isDeleting ? erasingDelay : typingDelay;

        // If word is completely typed
        if (!isDeleting && charIndex === currentRole.length) {
            dynamicDelay = newTextDelay;
            isDeleting = true;
        } 
        // If word is completely deleted
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex++;
            if (roleIndex >= textRoles.length) {
                roleIndex = 0;
            }
            dynamicDelay = 500;
        }

        setTimeout(type, dynamicDelay);
    }

    if (typingTextElement) {
        setTimeout(type, newTextDelay + 250);
    }

    /* =========================================
       STICKY NAVBAR & SCROLL HIGHLIGHT
       ========================================= */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Navigation Link based on Scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* =========================================
       MOBILE MENU TOGGLE
       ========================================= */
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Toggle Font Awesome icon between bars and times
            const icon = hamburger.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if(hamburger) {
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    /* =========================================
       SCROLL REVEAL ANIMATIONS
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* =========================================
       UPDATE COPYRIGHT YEAR
       ========================================= */
    const yearSpan = document.getElementById('year');
    if(yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* =========================================
       FORM SUBMISSION UX
       ========================================= */
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
            
            // Gather form data
            const formData = new FormData(contactForm);

            // Send via AJAX to FormSubmit
            fetch('https://formsubmit.co/ajax/sumbulathpr@gmail.com', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => response.json())
            .then(data => {
                if(data.success) {
                    btn.innerHTML = 'Sent Successfully <i class="fas fa-check"></i>';
                    btn.style.background = '#10b981'; // Success Green
                    contactForm.reset();
                } else {
                    btn.innerHTML = 'Error Sending <i class="fas fa-times"></i>';
                    btn.style.background = '#ef4444'; // Error Red
                }
            })
            .catch(error => {
                console.error('Error:', error);
                btn.innerHTML = 'Error Sending <i class="fas fa-times"></i>';
                btn.style.background = '#ef4444'; // Error Red
            })
            .finally(() => {
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = ''; // reset to default CSS
                }, 3000);
            });
        });
    }

});
