// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {

    // ===== BACKGROUND SLIDESHOW =====
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;

    function changeSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % totalSlides;
        slides[currentSlide].classList.add('active');
    }

    // Change slide every 5 seconds
    setInterval(changeSlide, 5000);

    // ===== FLOATING PARTICLES =====
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        const particleCount = 30;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    createParticles();

    // ===== ENVELOPE OPENING =====
    const envelope = document.getElementById('envelope');
    const mainContent = document.getElementById('mainContent');
    const heroSection = document.querySelector('.hero-section');

    console.log('Envelope:', envelope);
    console.log('Main Content:', mainContent);
    console.log('Hero Section:', heroSection);

    if (envelope && mainContent && heroSection) {
        envelope.addEventListener('click', function () {
            console.log('Envelope clicked!');
            envelope.classList.add('open');

            // Wait for envelope animation, then show main content
            setTimeout(() => {
                heroSection.style.display = 'none';
                mainContent.style.display = 'block';
                mainContent.classList.add('show');

                // Trigger scroll animations
                animateOnScroll();

                console.log('Main content should be visible now');
            }, 800);
        });
    } else {
        console.error('Missing elements:', { envelope, mainContent, heroSection });
    }

    // ===== SCROLL ANIMATIONS =====
    function animateOnScroll() {
        const messageCards = document.querySelectorAll('.message-card, .proposal-card, .teddy-container');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.2
        });

        messageCards.forEach(card => {
            observer.observe(card);
        });
    }

    // ===== BUTTON INTERACTIONS =====
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const successSection = document.getElementById('successSection');
    const proposalSection = document.querySelector('.proposal-section');

    // YES Button - Show celebration
    if (yesBtn) {
        yesBtn.addEventListener('click', function () {
            console.log('YES button clicked!');

            // Create confetti
            createConfetti();

            // Create floating hearts
            createFloatingHearts();

            // Show success section
            setTimeout(() => {
                if (successSection) {
                    successSection.classList.add('show');
                    successSection.scrollIntoView({ behavior: 'smooth' });
                }
            }, 1000);

            // Add glow effect to button
            yesBtn.style.animation = 'pulse 0.5s ease';
        });
    }

    // NO Button - Playful evasion
    let noBtnMoveCount = 0;

    if (noBtn) {
        noBtn.addEventListener('mouseenter', function () {
            moveNoButton();
        });

        noBtn.addEventListener('touchstart', function (e) {
            e.preventDefault();
            moveNoButton();
        });

        noBtn.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            moveNoButton();
            return false;
        });
    }

    function moveNoButton() {
        if (!noBtn) return;

        const container = document.querySelector('.buttons-container');
        if (!container) return;

        // Calculate safe movement range
        const maxX = 150; // Maximum horizontal movement
        const maxY = 80;  // Maximum vertical movement

        // Generate random position within safe bounds
        let newX = (Math.random() - 0.5) * maxX;
        let newY = (Math.random() - 0.5) * maxY;

        // Apply transform with scale
        let scale = 1;
        noBtnMoveCount++;

        if (noBtnMoveCount > 3) {
            scale = 0.95;
        }
        if (noBtnMoveCount > 6) {
            scale = 0.9;
        }

        noBtn.style.transform = `translate(${newX}px, ${newY}px) scale(${scale})`;
        noBtn.style.transition = 'transform 0.3s ease';
    }

    // ===== CONFETTI ANIMATION =====
    function createConfetti() {
        const canvas = document.getElementById('confetti');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const confettiPieces = [];
        const confettiCount = 150;
        const colors = ['#ff6b9d', '#feca57', '#ff8fab', '#c44569', '#ff6348', '#a29bfe'];

        class ConfettiPiece {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height - canvas.height;
                this.size = Math.random() * 8 + 5;
                this.speedY = Math.random() * 3 + 2;
                this.speedX = Math.random() * 2 - 1;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.rotation = Math.random() * 360;
                this.rotationSpeed = Math.random() * 10 - 5;
            }

            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                this.rotation += this.rotationSpeed;

                if (this.y > canvas.height) {
                    this.y = -10;
                    this.x = Math.random() * canvas.width;
                }
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation * Math.PI / 180);
                ctx.fillStyle = this.color;
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
                ctx.restore();
            }
        }

        for (let i = 0; i < confettiCount; i++) {
            confettiPieces.push(new ConfettiPiece());
        }

        function animateConfetti() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            confettiPieces.forEach(piece => {
                piece.update();
                piece.draw();
            });

            requestAnimationFrame(animateConfetti);
        }

        animateConfetti();

        // Stop confetti after 10 seconds
        setTimeout(() => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 10000);
    }

    // ===== FLOATING HEARTS =====
    function createFloatingHearts() {
        const celebrationContainer = document.getElementById('celebrationHearts');
        if (!celebrationContainer) return;

        const hearts = ['💕', '💖', '💗', '💓', '💝', '💘', '❤️', '💞'];

        for (let i = 0; i < 20; i++) {
            const heart = document.createElement('span');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.animation = `floatHeart ${Math.random() * 3 + 3}s ease-in-out infinite`;
            heart.style.animationDelay = Math.random() * 2 + 's';
            heart.style.opacity = '0';
            celebrationContainer.appendChild(heart);
        }
    }

    // Add floating heart animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatHeart {
            0% {
                transform: translateY(0) scale(0);
                opacity: 0;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) scale(1.5);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ===== SMOOTH SCROLL =====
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

    // ===== WINDOW RESIZE HANDLER =====
    window.addEventListener('resize', () => {
        const canvas = document.getElementById('confetti');
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });

    // ===== INITIAL SETUP =====
    // Ensure main content is hidden initially
    if (mainContent) {
        mainContent.style.display = 'none';
    }

    console.log('Script initialized successfully!');
});
