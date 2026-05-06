// === Navbar scroll effect ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// === Hamburger Menu ===
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Tutup menu saat link diklik
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// === Partikel Konser ===
const particlesContainer = document.getElementById('particlesContainer');
const particleColors = [
    '#FFD54F', '#FFE566', '#FFF3C4', '#FFEB8A',
    '#81C784', '#A5D6A7', '#C8E6C9', '#FFB300',
    '#FFFAF0', '#FFFFFF'
];

function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    const size = Math.random() * 10 + 4;
    const color = particleColors[Math.floor(Math.random() * particleColors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 8 + 6;
    const delay = Math.random() * 5;

    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        left: ${left}%;
        bottom: -20px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        box-shadow: 0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color};
    `;
    particlesContainer.appendChild(particle);

    const totalDuration = (duration + delay) * 1000;
    setTimeout(() => {
        if (particle.parentNode) {
            particle.remove();
        }
    }, totalDuration + 500);
}

function spawnParticles() {
    const particleCount = window.innerWidth < 600 ? 20 : 35;
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            createParticle();
        }, i * 200);
    }
}

spawnParticles();
setInterval(() => {
    if (particlesContainer.children.length < 50) {
        createParticle();
    }
}, 800);

// === Smooth scroll untuk semua anchor link ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const offset = navbar.offsetHeight + 10;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// === Animasi scroll reveal sederhana ===
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll(
    '.gallery-card, .testimonial-card, .highlight-card, .about-text, .section-title'
).forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    observer.observe(el);
});

// Trigger awal untuk elemen yang sudah terlihat
setTimeout(() => {
    document.querySelectorAll('.gallery-card, .testimonial-card, .highlight-card, .about-text, .section-title')
        .forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
}, 300);

console.log('🎵✨ SunVibe Festival — Website siap! Energi musik menunggumu! ✨🎵');