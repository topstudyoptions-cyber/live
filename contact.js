/* CONTACT PAGE LOGIC */

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. GSAP REVEAL ANIMATIONS
    if (typeof gsap !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Content Reveal
        gsap.from(".contact-hero .anim-up", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Panels Reveal
        gsap.from(".anim-left", {
            scrollTrigger: {
                trigger: ".contact-main",
                start: "top 80%",
            },
            x: -100,
            opacity: 0,
            duration: 1.2,
            ease: "power2.out"
        });

        gsap.from(".anim-right", {
            scrollTrigger: {
                trigger: ".contact-main",
                start: "top 80%",
            },
            x: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power2.out"
        });

        // Generic anim-up on scroll
        document.querySelectorAll(".anim-up").forEach(el => {
            if (el.closest('.contact-hero')) return; // Skip hero (already handled)
            
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 90%",
                    toggleActions: "play none none none",
                    once: true
                },
                y: 60,
                autoAlpha: 0,
                duration: 1,
                ease: "power2.out"
            });
        });
    }

    // 2. FORM SUBMISSION SIMULATION
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const btn = contactForm.querySelector(".submit-btn-premium");
            const originalText = btn.innerHTML;
            
            // Show Loading State
            btn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
            btn.style.opacity = "0.7";
            btn.style.pointerEvents = "none";

            // Simulate Network Delay
            setTimeout(() => {
                btn.innerHTML = '<span>Message Sent!</span> <i class="fa-solid fa-check"></i>';
                btn.style.background = "#22C55E"; // Green
                
                // Show success toast or alert (optional)
                alert("Thank you! Your message has been sent successfully. Our team will contact you shortly.");
                
                // Reset Form
                contactForm.reset();

                // Reset Button after 3 seconds
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = ""; // Back to CSS default
                    btn.style.opacity = "";
                    btn.style.pointerEvents = "";
                }, 3000);
            }, 2000);
        });
    }

    // 3. NAVBAR STICKY EFFECT (If not in global script)
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(255, 255, 255, 0.95)";
            navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
        } else {
            navbar.style.background = "rgba(234, 234, 240, 0.8)";
            navbar.style.boxShadow = "none";
        }
    });
});
