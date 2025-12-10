// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    // Toggle mobile menu visibility
    const mobileMenu = document.querySelector('.md\\:flex');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex');
        mobileMenu.classList.toggle('flex-col');
        mobileMenu.classList.toggle('absolute');
        mobileMenu.classList.toggle('top-16');
        mobileMenu.classList.toggle('left-0');
        mobileMenu.classList.toggle('right-0');
        mobileMenu.classList.toggle('bg-dark');
        mobileMenu.classList.toggle('p-4');
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    const mobileMenu = document.querySelector('.md\\:flex');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
    }
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 50) {
        navbar.classList.remove('bg-dark/95');
        navbar.classList.add('bg-dark');
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.classList.remove('bg-dark');
        navbar.classList.add('bg-dark/95');
        navbar.style.boxShadow = 'none';
    }
});

// Active navigation link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.bg-gradient-to-br, .space-y-6, .space-y-8');
    
    animateElements.forEach(el => {
        el.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-700');
        observer.observe(el);
    });
});

// Contact form handling with Gmail integration
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Send email using EmailJS
        sendEmailToGmail(name, email, subject, message);
    });
}

// Function to send email to Gmail using EmailJS
function sendEmailToGmail(name, email, subject, message) {
    // Show loading state
    const submitBtn = document.querySelector('.contact-form button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    
    // Prepare email parameters
    const templateParams = {
        to_email: 'cediecedrick15@gmail.com', // Your Gmail address
        from_name: name,
        from_email: email,
        subject: subject,
        message: message,
        reply_to: email
    };
    
    // Send email via EmailJS
    emailjs.send('service_id', 'template_id', templateParams)
        .then((response) => {
            console.log('Email sent successfully!', response.status, response.text);
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        })
        .catch((error) => {
            console.error('Failed to send email:', error);
            showNotification('Failed to send message. Please try again or contact me directly.', 'error');
            
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#10b981';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#ef4444';
    } else {
        notification.style.backgroundColor = '#3b82f6';
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        // Only run typing animation on desktop
        if (window.innerWidth > 768) {
            setTimeout(() => {
                typeWriter(heroTitle, originalText, 50);
            }, 500);
        }
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Skill items hover effect
document.addEventListener('DOMContentLoaded', () => {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.1) rotate(2deg)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1) rotate(0deg)';
        });
    });
});

// Project cards tilt effect
document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
});

// Scroll to top functionality
function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border: none;
        border-radius: 50%;
        background: #2563eb;
        color: white;
        font-size: 18px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top when clicked
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'scale(1.1)';
        scrollBtn.style.background = '#1d4ed8';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'scale(1)';
        scrollBtn.style.background = '#2563eb';
    });
}

// Initialize scroll to top button
document.addEventListener('DOMContentLoaded', createScrollToTopButton);

// Certificates Modal functionality
document.addEventListener('DOMContentLoaded', () => {
    const viewCertificatesBtn = document.getElementById('viewCertificatesBtn');
    const certificatesModal = document.getElementById('certificatesModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    if (viewCertificatesBtn && certificatesModal && closeModalBtn) {
        // Open modal
        viewCertificatesBtn.addEventListener('click', () => {
            certificatesModal.classList.remove('hidden');
            certificatesModal.classList.add('flex');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        // Close modal
        closeModalBtn.addEventListener('click', () => {
            certificatesModal.classList.add('hidden');
            certificatesModal.classList.remove('flex');
            document.body.style.overflow = 'auto'; // Restore scrolling
        });

        // Close modal when clicking outside
        certificatesModal.addEventListener('click', (e) => {
            if (e.target === certificatesModal) {
                certificatesModal.classList.add('hidden');
                certificatesModal.classList.remove('flex');
                document.body.style.overflow = 'auto';
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !certificatesModal.classList.contains('hidden')) {
                certificatesModal.classList.add('hidden');
                certificatesModal.classList.remove('flex');
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// Certificate viewing functionality
function viewCertificate(filename) {
    const certificateViewerModal = document.getElementById('certificateViewerModal');
    const certificateImage = document.getElementById('certificateImage');
    const certificateTitle = document.getElementById('certificateTitle');
    const downloadCertificate = document.getElementById('downloadCertificate');
    
    if (certificateViewerModal && certificateImage && certificateTitle && downloadCertificate) {
        // Set the certificate image source
        certificateImage.src = `Certificates Cedie/${filename}`;
        certificateImage.alt = filename;
        
        // Set the title
        certificateTitle.textContent = filename.replace('.png', '').replace('.jpg', '').replace('_', ' ');
        
        // Set the download link
        downloadCertificate.href = `Certificates Cedie/${filename}`;
        downloadCertificate.download = filename;
        
        // Show the modal
        certificateViewerModal.classList.remove('hidden');
        certificateViewerModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }
}

// Certificate viewer modal functionality
document.addEventListener('DOMContentLoaded', () => {
    const certificateViewerModal = document.getElementById('certificateViewerModal');
    const closeCertificateViewerBtn = document.getElementById('closeCertificateViewerBtn');

    if (certificateViewerModal && closeCertificateViewerBtn) {
        // Close modal
        closeCertificateViewerBtn.addEventListener('click', () => {
            certificateViewerModal.classList.add('hidden');
            certificateViewerModal.classList.remove('flex');
            document.body.style.overflow = 'auto';
        });

        // Close modal when clicking outside
        certificateViewerModal.addEventListener('click', (e) => {
            if (e.target === certificateViewerModal) {
                certificateViewerModal.classList.add('hidden');
                certificateViewerModal.classList.remove('flex');
                document.body.style.overflow = 'auto';
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !certificateViewerModal.classList.contains('hidden')) {
                certificateViewerModal.classList.add('hidden');
                certificateViewerModal.classList.remove('flex');
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// Application and Cover Letter functionality
function viewApplicationLetter() {
    const letterModal = document.getElementById('letterModal');
    const letterContent = document.getElementById('letterContent');
    
    // Show loading state
    letterContent.innerHTML = `
        <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:white;">
            <div style="text-align:center;">
                <div style="font-size:48px; margin-bottom:20px;">📄</div>
                <p style="color:#666; font-size:16px;">Loading Application Letter...</p>
                <div style="margin-top:20px; display:inline-block; width:40px; height:40px; border:4px solid #fbbf24; border-top:4px solid transparent; border-radius:50%; animation:spin 1s linear infinite;"></div>
            </div>
        </div>
    `;
    
    letterModal.classList.remove('hidden');
    letterModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    
    // Load and convert DOCX to HTML
    fetch('Application Letter for INTERNSHIP.docx')
        .then(response => response.arrayBuffer())
        .then(arrayBuffer => {
            return mammoth.convertToHtml({arrayBuffer: arrayBuffer});
        })
        .then(result => {
            letterContent.innerHTML = `
                <div style="width:100%; height:100%; overflow:auto; background:white; padding:40px;">
                    <div style="max-width:900px; margin:0 auto; font-family:Arial, sans-serif; color:#333; line-height:1.6;">
                        <h2 style="color:#fbbf24; margin-bottom:30px; border-bottom:2px solid #fbbf24; padding-bottom:10px;">Application Letter for INTERNSHIP</h2>
                        ${result.value}
                    </div>
                </div>
            `;
        })
        .catch(err => {
            console.error('Error loading document:', err);
            letterContent.innerHTML = `
                <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:white; padding:40px;">
                    <div style="text-align:center; color:#666;">
                        <p style="font-size:18px; margin-bottom:20px;">Unable to load document directly.</p>
                        <p style="margin-bottom:20px;">Please download the file to view it:</p>
                        <a href="Application Letter for INTERNSHIP.docx" 
                           style="display:inline-block; padding:12px 24px; background:#fbbf24; color:#0f172a; text-decoration:none; border-radius:6px; font-weight:bold; cursor:pointer;"
                           download>
                            📥 Download Application Letter
                        </a>
                    </div>
                </div>
            `;
        });
}

function viewCoverLetter() {
    const letterModal = document.getElementById('letterModal');
    const letterContent = document.getElementById('letterContent');
    
    // Show loading state
    letterContent.innerHTML = `
        <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:white;">
            <div style="text-align:center;">
                <div style="font-size:48px; margin-bottom:20px;">📄</div>
                <p style="color:#666; font-size:16px;">Loading Cover Letter...</p>
                <div style="margin-top:20px; display:inline-block; width:40px; height:40px; border:4px solid #fbbf24; border-top:4px solid transparent; border-radius:50%; animation:spin 1s linear infinite;"></div>
            </div>
        </div>
    `;
    
    letterModal.classList.remove('hidden');
    letterModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    
    // Load and convert DOCX to HTML
    fetch('Cover Letter for INTERNSHIP.docx')
        .then(response => response.arrayBuffer())
        .then(arrayBuffer => {
            return mammoth.convertToHtml({arrayBuffer: arrayBuffer});
        })
        .then(result => {
            letterContent.innerHTML = `
                <div style="width:100%; height:100%; overflow:auto; background:white; padding:40px;">
                    <div style="max-width:900px; margin:0 auto; font-family:Arial, sans-serif; color:#333; line-height:1.6;">
                        <h2 style="color:#fbbf24; margin-bottom:30px; border-bottom:2px solid #fbbf24; padding-bottom:10px;">Cover Letter for INTERNSHIP</h2>
                        ${result.value}
                    </div>
                </div>
            `;
        })
        .catch(err => {
            console.error('Error loading document:', err);
            letterContent.innerHTML = `
                <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:white; padding:40px;">
                    <div style="text-align:center; color:#666;">
                        <p style="font-size:18px; margin-bottom:20px;">Unable to load document directly.</p>
                        <p style="margin-bottom:20px;">Please download the file to view it:</p>
                        <a href="Cover Letter for INTERNSHIP.docx" 
                           style="display:inline-block; padding:12px 24px; background:#fbbf24; color:#0f172a; text-decoration:none; border-radius:6px; font-weight:bold; cursor:pointer;"
                           download>
                            📥 Download Cover Letter
                        </a>
                    </div>
                </div>
            `;
        });
}

function closeLetter() {
    const letterModal = document.getElementById('letterModal');
    letterModal.classList.add('hidden');
    letterModal.classList.remove('flex');
    document.body.style.overflow = 'auto';
}

// Close letter modal when clicking outside
document.addEventListener('DOMContentLoaded', () => {
    const letterModal = document.getElementById('letterModal');
    
    if (letterModal) {
        letterModal.addEventListener('click', (e) => {
            if (e.target === letterModal) {
                closeLetter();
            }
        });
        
        // Close with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !letterModal.classList.contains('hidden')) {
                closeLetter();
            }
        });
    }
});

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add loaded class styles
const style = document.createElement('style');
style.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    .nav-link.active {
        color: #2563eb;
    }
    
    .nav-link.active::after {
        width: 100%;
    }
    
    @keyframes spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }
`;
document.head.appendChild(style);
