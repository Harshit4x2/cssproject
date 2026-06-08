// Initialize AOS Animation Library
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        once: true,
        offset: 50,
        duration: 800,
        easing: 'ease-in-out-cubic',
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Typing Animation for Hero Section
    const typingText = document.querySelector('.typing-text');
    const textToType = "Harshit";
    let index = 0;
    let isDeleting = false;

    function typeEffect() {
        if (!typingText) return;
        
        // Add text
        if (!isDeleting && index <= textToType.length) {
            typingText.innerHTML = textToType.slice(0, index);
            index++;
            setTimeout(typeEffect, 200);
        } 
        // Wait at the end, then start deleting
        else if (index > textToType.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000); // Pause before deleting
        }
        // Delete text
        else if (isDeleting && index > 0) {
            typingText.innerHTML = textToType.slice(0, index - 1);
            index--;
            setTimeout(typeEffect, 100);
        }
        // Wait when empty, then start typing again
        else if (isDeleting && index === 0) {
            isDeleting = false;
            setTimeout(typeEffect, 500); // Pause before re-typing
        }
    }

    // Start typing effect after a small delay
    setTimeout(typeEffect, 1000);

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    // Close mobile menu if open
                    const mobileMenu = document.getElementById('mobileMenu');
                    if (mobileMenu.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(mobileMenu);
                        bsCollapse.hide();
                    }
                    
                    const navbarHeight = navbar.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Form submission handler (prevent default for demo)
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;
            
            // Simulate network request
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully';
                btn.classList.replace('btn-primary', 'bg-green-500');
                this.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.replace('bg-green-500', 'btn-primary');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
});
