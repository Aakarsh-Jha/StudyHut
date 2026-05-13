// Navbar scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');
const navActions = document.querySelector('.nav-actions');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        const icon = mobileToggle.querySelector('i');
        
        // This is a simple toggle. In a real app, you'd want a proper mobile menu overlay.
        if (navLinks.style.display === 'flex') {
            navLinks.style.display = 'none';
            navActions.style.display = 'none';
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        } else {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'rgba(255, 255, 255, 0.98)';
            navLinks.style.backdropFilter = 'blur(10px)';
            navLinks.style.padding = '20px';
            navLinks.style.borderBottom = '1px solid rgba(0,0,0,0.05)';
            
            navActions.style.display = 'flex';
            navActions.style.position = 'absolute';
            navActions.style.top = 'calc(100% + 200px)';
            navActions.style.left = '0';
            navActions.style.width = '100%';
            navActions.style.justifyContent = 'center';
            navActions.style.background = 'rgba(255, 255, 255, 0.98)';
            navActions.style.padding = '20px';
            
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        }
    });
}

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// Quiz Card Interaction
const quizOpts = document.querySelectorAll('.quiz-opt');

quizOpts.forEach(opt => {
    opt.addEventListener('click', function() {
        // Reset others
        quizOpts.forEach(o => {
            o.style.background = '#f8fafc';
            o.style.borderColor = 'rgba(0,0,0,0.06)';
            o.style.color = '#1e293b';
            if(o.querySelector('i')) o.querySelector('i').remove();
        });

        // Check if correct
        if (this.classList.contains('correct')) {
            this.style.background = 'rgba(16, 185, 129, 0.1)';
            this.style.borderColor = '#10b981';
            this.style.color = '#10b981';
            this.innerHTML = 'B) O(log n) <i class="fa-solid fa-check"></i>';
        } else {
            this.style.background = 'rgba(244, 63, 94, 0.1)';
            this.style.borderColor = '#f43f5e';
            this.style.color = '#f43f5e';
            this.innerHTML += ' <i class="fa-solid fa-xmark"></i>';
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach((el) => {
    observer.observe(el);
});

// Contact form simulation
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
        btn.style.opacity = '0.8';
        
        setTimeout(() => {
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
            btn.style.background = '#10b981';
            btn.style.opacity = '1';
            contactForm.reset();
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 3000);
        }, 1500);
    });
}
