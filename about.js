
document.addEventListener("DOMContentLoaded", function() {
    const track = document.getElementById('statsTrack');
    const slides = document.querySelectorAll('.stat-card');
    const dotsContainer = document.getElementById('statsDots');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    let currentIndex = 0;
    const totalSlides = slides.length;

    // 1. Create Dots
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    // 2. Main Slide Function
    function goToSlide(index) {
        if (index < 0) index = totalSlides - 1;
        if (index >= totalSlides) index = 0;
        
        currentIndex = index;
        // Using Percentage (%) is safer than pixels (px)
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update Dots
        dots.forEach(d => d.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    }

    // 3. Button Click Listeners
    nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        goToSlide(currentIndex + 1);
        startAutoPlay();
    });

    prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        goToSlide(currentIndex - 1);
        startAutoPlay();
    });

    // 4. Auto-Play Logic
    let slideInterval;
    function startAutoPlay() {
        slideInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 4000); // 4 Seconds
    }

    function stopAutoPlay() {
        clearInterval(slideInterval);
    }

    // Start on load
    startAutoPlay();
});

document.addEventListener("DOMContentLoaded", function() {
    const wrapper = document.getElementById('newsWrapper');
    const next = document.getElementById('nBtn');
    const prev = document.getElementById('pBtn');
    const fill = document.getElementById('pFill');
    
    let index = 0;
    const cards = document.querySelectorAll('.news-item');
    const total = cards.length;

    function updateSlider() {
        const width = cards[0].offsetWidth + 30; // Card + Gap
        wrapper.style.transform = `translateX(-${index * width}px)`;
        
        // Update Progress Bar
        const progress = ((index + 1) / total) * 100;
        fill.style.width = `${progress}%`;
    }

    next.onclick = () => {
        index = (index + 1) % total;
        updateSlider();
    };

    prev.onclick = () => {
        index = (index - 1 + total) % total;
        updateSlider();
    };

    // Auto Play
    let auto = setInterval(next.onclick, 5000);

    // Pause on Hover
    wrapper.parentElement.onmouseenter = () => clearInterval(auto);
    wrapper.parentElement.onmouseleave = () => auto = setInterval(next.onclick, 5000);
});

const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll(".cards");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    sections.forEach(sec => sec.classList.remove("active"));

    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// Scroll Reveal Animation
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.2
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.why-card').forEach(card => {
        revealObserver.observe(card);
    });
});