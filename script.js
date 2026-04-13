document.addEventListener("DOMContentLoaded", () => {
    // Elegant, snappy "deal-in" animation for the Bento cards
    
    // Make sure initial state is hidden (handled in CSS by .bento-anim)
    gsap.set(".bento-anim", { autoAlpha: 0, y: 30, scale: 0.95 });

    // Animate them in sequentially
    gsap.to(".bento-anim", {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.2
    });

    // Sub-animations inside specific cards for an extra pop
    const timelineItems = document.querySelectorAll(".c-timeline-item");
    if(timelineItems.length > 0) {
        gsap.fromTo(timelineItems, 
            { autoAlpha: 0, x: -10 },
            { 
                autoAlpha: 1, 
                x: 0, 
                duration: 0.5, 
                stagger: 0.1, 
                ease: "power2.out",
                delay: 0.8 // Play after main cards appear
            }
        );
    }

    // Language Toggle Switch
    const langSwitch = document.querySelector(".lang-switch");
    if (langSwitch) {
        langSwitch.addEventListener("click", () => {
            langSwitch.classList.toggle("de-active");
            
            // Determine active language
            const isGerman = langSwitch.classList.contains("de-active");
            const targetLang = isGerman ? "de" : "en";
            
            // Re-map texts for all i18n items
            document.querySelectorAll("[data-i18n]").forEach(el => {
                const translation = el.getAttribute(`data-${targetLang}`);
                if (translation) {
                    el.innerHTML = translation;
                }
            });
        });
    }
});
