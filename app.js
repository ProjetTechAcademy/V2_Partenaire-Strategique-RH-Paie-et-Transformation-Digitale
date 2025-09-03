// VARIABLES GLOBALES ULTRA-COLORÉES
let currentTheme = 'dark';
let particleCount = 50;
let rainbowColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#F7B801', '#A8E6CF', '#FFB6C1', '#9B59B6', '#E67E22'];
let isAnimating = false;
let particleAnimationId;

// INITIALISATION SPECTACULAIRE
document.addEventListener('DOMContentLoaded', function() {
    showSpectacularWelcome();
    setTimeout(() => {
        initializeRainbowTheme();
        createColorfulParticles();
        initializeRainbowNavigation();
        initializeSpectacularScrollAnimations();
        initializeRainbowSkillBars();
        initializeColorfulContactForm();
        initializeRainbowPDFDownload();
        initializeMobileRainbowNavigation();
        initializeInteractiveHoverEffects();
        initializeColorfulClicks();
        startBackgroundAnimations();
        enableRainbowMode();
    }, 1000);
});

// ACCUEIL SPECTACULAIRE
function showSpectacularWelcome() {
    const welcomeOverlay = document.createElement('div');
    welcomeOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, #FF6B6B, #4ECDC4, #F7B801, #9B59B6);
        background-size: 400% 400%;
        animation: morphBackground 2s ease-in-out infinite;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        color: white;
        font-family: var(--font-family-base);
    `;
    
    welcomeOverlay.innerHTML = `
        <h1 style="font-size: 48px; margin: 0 0 20px 0; text-shadow: 0 0 30px rgba(255,255,255,0.8); animation: rainbowText 2s ease-in-out infinite;">
            ✨ CV ULTRA-COLORÉ ✨
        </h1>
        <p style="font-size: 24px; margin: 0; text-shadow: 0 0 20px rgba(255,255,255,0.6); animation: neonPulse 1.5s ease-in-out infinite;">
            Mathilde Martine PAISLEY
        </p>
        <div style="margin-top: 40px; width: 100px; height: 4px; background: white; border-radius: 2px; animation: skillBarFill 2s ease-out forwards;"></div>
    `;
    
    document.body.appendChild(welcomeOverlay);
    
    setTimeout(() => {
        welcomeOverlay.style.opacity = '0';
        welcomeOverlay.style.transform = 'scale(1.2)';
        welcomeOverlay.style.transition = 'all 0.8s ease-out';
        
        setTimeout(() => {
            document.body.removeChild(welcomeOverlay);
        }, 800);
    }, 3000);
}

// THÈME ARC-EN-CIEL DYNAMIQUE
function initializeRainbowTheme() {
    const themeToggle = document.getElementById('themeToggle');
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function(e) {
            e.preventDefault();
            switchRainbowTheme();
        });
    }
    
    // Animation continue du toggle
    setInterval(() => {
        if (themeToggle) {
            const randomColor = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
            themeToggle.style.boxShadow = `0 0 30px ${randomColor}`;
        }
    }, 1000);
}

function switchRainbowTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');
    
    // Effet de transition spectaculaire
    const transitionOverlay = document.createElement('div');
    transitionOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, ${rainbowColors.join(', ')});
        z-index: 9999;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.5s ease;
    `;
    
    document.body.appendChild(transitionOverlay);
    
    setTimeout(() => {
        transitionOverlay.style.opacity = '0.8';
    }, 50);
    
    setTimeout(() => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        if (currentTheme === 'dark') {
            body.style.background = '#000';
            body.style.color = '#fff';
        } else {
            body.style.background = 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #F7B801)';
            body.style.color = '#000';
        }
        
        // Animation du bouton
        if (themeToggle) {
            themeToggle.style.transform = 'scale(1.5) rotate(720deg)';
            themeToggle.style.filter = 'hue-rotate(180deg)';
            
            setTimeout(() => {
                themeToggle.style.transform = '';
                themeToggle.style.filter = '';
            }, 600);
        }
        
        transitionOverlay.style.opacity = '0';
        
        setTimeout(() => {
            document.body.removeChild(transitionOverlay);
        }, 500);
        
        showRainbowNotification('Thème changé avec style ! ✨', 'success');
    }, 300);
}

// SYSTÈME DE PARTICULES COLORÉES ULTRA-DYNAMIQUE
function createColorfulParticles() {
    const particlesContainer = document.getElementById('particlesContainer');
    if (!particlesContainer) return;
    
    // Nettoyer les particules existantes
    particlesContainer.innerHTML = '';
    
    for (let i = 0; i < particleCount; i++) {
        createRainbowParticle(particlesContainer, i);
    }
    
    // Ajouter des particules en continu
    setInterval(() => {
        if (particlesContainer.children.length < particleCount * 2) {
            createRainbowParticle(particlesContainer);
        }
    }, 200);
}

function createRainbowParticle(container, index = 0) {
    const particle = document.createElement('div');
    particle.className = 'color-particle';
    
    const size = Math.random() * 12 + 4;
    const color = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
    const opacity = Math.random() * 0.8 + 0.3;
    
    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, ${color}, transparent);
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${opacity};
        animation: particleDance ${Math.random() * 6 + 4}s ease-in-out infinite;
        animation-delay: ${index * 0.1}s;
        box-shadow: 0 0 ${size * 2}px ${color};
        filter: hue-rotate(${Math.random() * 360}deg);
    `;
    
    container.appendChild(particle);
    
    // Nettoyer après animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, (Math.random() * 8 + 6) * 1000);
}

// NAVIGATION ARC-EN-CIEL ULTRA-INTERACTIVE
function initializeRainbowNavigation() {
    const navLinks = document.querySelectorAll('.nav-rainbow-link');
    const sections = document.querySelectorAll('.rainbow-section');
    
    navLinks.forEach((link, index) => {
        const color = rainbowColors[index % rainbowColors.length];
        link.style.setProperty('--data-color', color);
        link.setAttribute('data-color', color);
        
        // Effet de survol spectaculaire
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(15px) scale(1.1) rotate(2deg)';
            this.style.boxShadow = `0 0 30px ${color}, 0 0 60px ${color}`;
            this.style.filter = 'brightness(1.3)';
            
            // Créer des étincelles
            createSparkles(this, color);
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
            this.style.filter = '';
        });
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Animation de navigation spectaculaire
                createNavigationEffect(color);
                
                // Smooth scroll avec effet
                const yOffset = -100;
                const y = targetSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
                
                window.scrollTo({
                    top: y,
                    behavior: 'smooth'
                });
                
                updateActiveRainbowNav(this, color);
                showRainbowNotification(`Navigation vers ${this.textContent.trim()} ! 🚀`, 'info', color);
                
                // Fermer menu mobile
                closeMobileNavWithEffect();
            }
        });
    });
    
    // Détection de scroll avec effets
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            updateActiveNavOnScroll();
            addScrollParticles();
        }, 50);
    });
    
    // Initialiser le premier lien
    if (navLinks.length > 0) {
        updateActiveRainbowNav(navLinks[0], rainbowColors[0]);
    }
}

function createSparkles(element, color) {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: ${color};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: sparkleRotate 1s ease-out forwards;
            box-shadow: 0 0 10px ${color};
            z-index: 1000;
            pointer-events: none;
        `;
        
        element.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
}

function createNavigationEffect(color) {
    const effect = document.createElement('div');
    effect.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, ${color}, transparent);
        border-radius: 50%;
        z-index: 9998;
        pointer-events: none;
        animation: rippleEffect 1s ease-out forwards;
        box-shadow: 0 0 50px ${color};
    `;
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        document.body.removeChild(effect);
    }, 1000);
}

function updateActiveRainbowNav(activeLink, color) {
    const navLinks = document.querySelectorAll('.nav-rainbow-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        link.style.background = '';
    });
    
    activeLink.classList.add('active');
    activeLink.style.background = color;
    activeLink.style.boxShadow = `0 0 20px ${color}`;
}

function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('.rainbow-section');
    const navLinks = document.querySelectorAll('.nav-rainbow-link');
    
    let current = '';
    let currentIndex = 0;
    
    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
            currentIndex = index;
        }
    });
    
    navLinks.forEach((link, index) => {
        if (link.getAttribute('data-section') === current) {
            const color = rainbowColors[index % rainbowColors.length];
            updateActiveRainbowNav(link, color);
        }
    });
}

function addScrollParticles() {
    const container = document.getElementById('particlesContainer');
    if (!container) return;
    
    for (let i = 0; i < 3; i++) {
        const particle = document.createElement('div');
        const color = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
        
        particle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: ${color};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: 50%;
            animation: particleDance 2s ease-out forwards;
            box-shadow: 0 0 15px ${color};
            pointer-events: none;
        `;
        
        container.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    }
}

// ANIMATIONS DE SCROLL SPECTACULAIRES
function initializeSpectacularScrollAnimations() {
    const sections = document.querySelectorAll('.rainbow-section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Effets spéciaux par section
                const sectionId = entry.target.id;
                setTimeout(() => {
                    triggerSectionAnimation(sectionId);
                }, 200);
                
                // Particles spécifiques à la section
                createSectionParticles(entry.target, index);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    sections.forEach((section, index) => {
        // Ajouter couleur de fond dynamique
        const bgColor = rainbowColors[index % rainbowColors.length];
        section.style.setProperty('--section-accent', bgColor);
        
        observer.observe(section);
    });
}

function triggerSectionAnimation(sectionId) {
    switch(sectionId) {
        case 'profil':
            animateExpertiseCardsSpectacular();
            break;
        case 'experience':
            animateTimelineSpectacular();
            break;
        case 'formation':
            animateFormationCardsSpectacular();
            break;
        case 'competences':
            // Les compétences s'animent avec leur propre système
            break;
        case 'interets':
            animateInteretCardsSpectacular();
            break;
        case 'rqth':
            animateRQTHSpectacular();
            break;
        case 'contact':
            animateContactSpectacular();
            break;
    }
}

function animateExpertiseCardsSpectacular() {
    const cards = document.querySelectorAll('.expertise-neon-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px) scale(0.8) rotate(-10deg)';
            card.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1) rotate(0deg)';
                
                // Effet d'explosion de couleurs
                createColorExplosion(card, rainbowColors[index % rainbowColors.length]);
            }, 100);
        }, index * 150);
    });
}

function animateTimelineSpectacular() {
    const items = document.querySelectorAll('.timeline-neon-item');
    items.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-100px) scale(0.9) rotate(-5deg)';
            item.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0) scale(1) rotate(0deg)';
                
                // Effet de traînée colorée
                createColorTrail(item, rainbowColors[index % rainbowColors.length]);
            }, 100);
        }, index * 200);
    });
}

function animateFormationCardsSpectacular() {
    const cards = document.querySelectorAll('.formation-neon-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.3) rotate(180deg)';
            card.style.transition = 'all 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1) rotate(0deg)';
                
                // Effet de halo coloré
                createColorHalo(card, rainbowColors[index % rainbowColors.length]);
            }, 100);
        }, index * 250);
    });
}

function animateInteretCardsSpectacular() {
    const cards = document.querySelectorAll('.interet-neon-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.5) rotate(-180deg) translateY(100px)';
            card.style.transition = 'all 1.2s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1) rotate(0deg) translateY(0)';
                
                // Effet de pluie de confettis
                createConfettiRain(card, rainbowColors[index % rainbowColors.length]);
            }, 100);
        }, index * 180);
    });
}

function animateRQTHSpectacular() {
    const card = document.querySelector('.rqth-neon-card');
    if (card) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8) rotateY(180deg)';
        card.style.transition = 'all 1s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1) rotateY(0deg)';
            
            createAccessibilityEffect(card);
        }, 200);
    }
}

function animateContactSpectacular() {
    const form = document.querySelector('.contact-neon-form');
    const actions = document.querySelector('.contact-neon-actions');
    
    if (form) {
        form.style.opacity = '0';
        form.style.transform = 'translateX(-100px) rotateY(-30deg)';
        form.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        setTimeout(() => {
            form.style.opacity = '1';
            form.style.transform = 'translateX(0) rotateY(0deg)';
        }, 200);
    }
    
    if (actions) {
        actions.style.opacity = '0';
        actions.style.transform = 'translateX(100px) rotateY(30deg)';
        actions.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        setTimeout(() => {
            actions.style.opacity = '1';
            actions.style.transform = 'translateX(0) rotateY(0deg)';
        }, 400);
    }
}

// EFFETS VISUELS SPECTACULAIRES
function createColorExplosion(element, color) {
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        const angle = (i / 12) * Math.PI * 2;
        const distance = 50 + Math.random() * 50;
        
        particle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: ${color};
            border-radius: 50%;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            animation: explode 1s ease-out forwards;
            box-shadow: 0 0 15px ${color};
            pointer-events: none;
            z-index: 1000;
        `;
        
        particle.style.setProperty('--angle', `${angle}rad`);
        particle.style.setProperty('--distance', `${distance}px`);
        
        element.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
}

function createColorTrail(element, color) {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: absolute;
        left: -10px;
        top: 0;
        width: 5px;
        height: 100%;
        background: linear-gradient(180deg, transparent, ${color}, transparent);
        border-radius: 2px;
        animation: trailEffect 1.5s ease-out forwards;
        box-shadow: 0 0 20px ${color};
        pointer-events: none;
        z-index: 999;
    `;
    
    element.appendChild(trail);
    
    setTimeout(() => {
        if (trail.parentNode) {
            trail.parentNode.removeChild(trail);
        }
    }, 1500);
}

function createColorHalo(element, color) {
    const halo = document.createElement('div');
    halo.style.cssText = `
        position: absolute;
        top: -20px;
        left: -20px;
        right: -20px;
        bottom: -20px;
        border: 2px solid ${color};
        border-radius: 50%;
        animation: haloExpand 2s ease-out forwards;
        box-shadow: 0 0 30px ${color};
        pointer-events: none;
        z-index: 999;
    `;
    
    element.appendChild(halo);
    
    setTimeout(() => {
        if (halo.parentNode) {
            halo.parentNode.removeChild(halo);
        }
    }, 2000);
}

function createConfettiRain(element, color) {
    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: absolute;
            width: 8px;
            height: 8px;
            background: ${color};
            left: ${Math.random() * 100}%;
            top: -20px;
            animation: confettiFall 2s ease-out forwards;
            animation-delay: ${Math.random() * 0.5}s;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            transform: rotate(${Math.random() * 360}deg);
            box-shadow: 0 0 10px ${color};
            pointer-events: none;
            z-index: 1000;
        `;
        
        element.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 2500);
    }
}

function createAccessibilityEffect(element) {
    const effect = document.createElement('div');
    effect.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border: 3px solid #9B59B6;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: accessibilityPulse 2s ease-out forwards;
        box-shadow: 0 0 40px #9B59B6;
        pointer-events: none;
        z-index: 999;
    `;
    
    element.appendChild(effect);
    
    setTimeout(() => {
        if (effect.parentNode) {
            effect.parentNode.removeChild(effect);
        }
    }, 2000);
}

function createSectionParticles(section, index) {
    const color = rainbowColors[index % rainbowColors.length];
    const particlesContainer = document.getElementById('particlesContainer');
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: radial-gradient(circle, ${color}, transparent);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${section.offsetTop + Math.random() * section.offsetHeight}px;
            animation: sectionParticleFloat 3s ease-out forwards;
            box-shadow: 0 0 20px ${color};
            pointer-events: none;
        `;
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 3000);
    }
}

// BARRES DE COMPÉTENCES ARC-EN-CIEL
function initializeRainbowSkillBars() {
    const skillSection = document.getElementById('competences');
    
    if (!skillSection) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    animateRainbowSkillBars();
                }, 500);
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    });
    
    observer.observe(skillSection);
}

function animateRainbowSkillBars() {
    const skillBars = document.querySelectorAll('.rainbow-progress');
    
    skillBars.forEach((bar, index) => {
        const percentage = bar.getAttribute('data-percent');
        const skill1Color = bar.style.getPropertyValue('--skill-color1');
        const skill2Color = bar.style.getPropertyValue('--skill-color2');
        
        setTimeout(() => {
            bar.style.setProperty('--target-width', percentage + '%');
            bar.style.animation = 'skillBarFill 2s ease-out forwards';
            
            // Effet de scintillement
            createSkillBarSparkles(bar, skill1Color, skill2Color);
            
            // Animation du pourcentage
            const percentageElement = bar.parentElement.parentElement.querySelector('.skill-percentage');
            if (percentageElement) {
                animatePercentageCounter(percentageElement, percentage);
            }
        }, index * 200);
    });
}

function createSkillBarSparkles(bar, color1, color2) {
    const sparkleInterval = setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: ${Math.random() > 0.5 ? color1 : color2};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: 50%;
            transform: translateY(-50%);
            animation: skillSparkle 1s ease-out forwards;
            box-shadow: 0 0 10px currentColor;
            pointer-events: none;
            z-index: 10;
        `;
        
        bar.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }, 300);
    
    setTimeout(() => {
        clearInterval(sparkleInterval);
    }, 3000);
}

function animatePercentageCounter(element, targetPercentage) {
    let currentPercentage = 0;
    const increment = targetPercentage / 60; // 60 frames pour l'animation
    
    const counter = setInterval(() => {
        currentPercentage += increment;
        
        if (currentPercentage >= targetPercentage) {
            currentPercentage = targetPercentage;
            clearInterval(counter);
            
            // Effet final
            element.style.transform = 'scale(1.2)';
            element.style.textShadow = `0 0 20px ${element.style.color}`;
            
            setTimeout(() => {
                element.style.transform = '';
            }, 300);
        }
        
        element.textContent = Math.round(currentPercentage) + '%';
    }, 33);
}

// FORMULAIRE DE CONTACT ULTRA-COLORÉ
function initializeColorfulContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    // Ajouter des effets aux inputs
    const inputs = contactForm.querySelectorAll('.rainbow-input');
    inputs.forEach((input, index) => {
        const color = rainbowColors[index % rainbowColors.length];
        
        input.addEventListener('focus', function() {
            this.style.borderColor = color;
            this.style.boxShadow = `0 0 25px ${color}`;
            this.style.transform = 'scale(1.02)';
            
            createInputParticles(this, color);
        });
        
        input.addEventListener('blur', function() {
            this.style.transform = '';
        });
        
        input.addEventListener('input', function() {
            if (this.value.length > 0) {
                this.style.background = `linear-gradient(45deg, rgba(0,0,0,0.8), ${color}20)`;
            } else {
                this.style.background = 'rgba(0, 0, 0, 0.6)';
            }
        });
    });
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleColorfulFormSubmission();
    });
}

function createInputParticles(input, color) {
    const rect = input.getBoundingClientRect();
    
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: ${color};
            border-radius: 50%;
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            animation: inputParticleFloat 2s ease-out forwards;
            box-shadow: 0 0 15px ${color};
            pointer-events: none;
            z-index: 10000;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    }
}

function handleColorfulFormSubmission() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('.rainbow-btn');
    const originalText = submitBtn.innerHTML;
    
    // Validation avec effets
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (!name || !email || !subject || !message) {
        showRainbowNotification('Veuillez remplir tous les champs obligatoires ! ⚠️', 'error', '#FF6B6B');
        shakeFormInputs();
        return;
    }
    
    // Animation de soumission spectaculaire
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Envoi magique en cours...</span>';
    submitBtn.style.background = 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #F7B801)';
    submitBtn.style.backgroundSize = '300% 300%';
    submitBtn.style.animation = 'morphBackground 1s ease-in-out infinite';
    submitBtn.disabled = true;
    
    // Créer des effets visuels pendant l'envoi
    createFormSubmissionEffect();
    
    setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> <span>Message envoyé avec style ! ✨</span>';
        submitBtn.style.background = 'linear-gradient(45deg, #A8E6CF, #4ECDC4)';
        submitBtn.style.animation = 'neonPulse 0.5s ease-in-out 3';
        
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
            submitBtn.style.animation = '';
            form.reset();
            
            // Réinitialiser les styles des inputs
            const inputs = form.querySelectorAll('.rainbow-input');
            inputs.forEach(input => {
                input.style.background = 'rgba(0, 0, 0, 0.6)';
            });
            
            showRainbowNotification('Message envoyé avec succès ! Mathilde vous répondra dans les plus brefs délais. 💫', 'success', '#A8E6CF');
            createSuccessConfetti();
        }, 2000);
    }, 1500);
}

function shakeFormInputs() {
    const inputs = document.querySelectorAll('.rainbow-input');
    inputs.forEach((input, index) => {
        setTimeout(() => {
            input.style.animation = 'shakeInput 0.5s ease-in-out';
            input.style.borderColor = '#FF6B6B';
            input.style.boxShadow = '0 0 20px #FF6B6B';
            
            setTimeout(() => {
                input.style.animation = '';
                input.style.borderColor = '';
                input.style.boxShadow = '';
            }, 500);
        }, index * 100);
    });
}

function createFormSubmissionEffect() {
    const form = document.querySelector('.contact-neon-form');
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        const color = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
        
        particle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: ${color};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: formSubmissionParticle 2s ease-out forwards;
            animation-delay: ${Math.random() * 0.5}s;
            box-shadow: 0 0 15px ${color};
            pointer-events: none;
            z-index: 1000;
        `;
        
        form.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2500);
    }
}

function createSuccessConfetti() {
    const colors = ['#FF6B6B', '#4ECDC4', '#F7B801', '#A8E6CF', '#FFB6C1'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${color};
            left: ${Math.random() * 100}vw;
            top: -20px;
            animation: successConfetti 3s ease-out forwards;
            animation-delay: ${Math.random() * 1}s;
            border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
            transform: rotate(${Math.random() * 360}deg);
            box-shadow: 0 0 10px ${color};
            pointer-events: none;
            z-index: 10000;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 4000);
    }
}

// TÉLÉCHARGEMENT PDF SPECTACULAIRE
function initializeRainbowPDFDownload() {
    const downloadBtn = document.getElementById('downloadPDF');
    
    if (!downloadBtn) return;
    
    downloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        handleSpectacularPDFDownload();
    });
}

function handleSpectacularPDFDownload() {
    const downloadBtn = document.getElementById('downloadPDF');
    const originalContent = downloadBtn.innerHTML;
    
    // Animation du bouton
    downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Génération magique du PDF...</span>';
    downloadBtn.style.background = 'linear-gradient(45deg, #9B59B6, #E67E22, #4ECDC4)';
    downloadBtn.style.backgroundSize = '300% 300%';
    downloadBtn.style.animation = 'morphBackground 1s ease-in-out infinite';
    downloadBtn.disabled = true;
    
    // Créer des effets visuels
    createPDFGenerationEffect();
    
    setTimeout(() => {
        downloadBtn.innerHTML = '<i class="fas fa-check"></i> <span>PDF généré avec style ! 📄✨</span>';
        downloadBtn.style.background = 'linear-gradient(45deg, #A8E6CF, #4ECDC4)';
        downloadBtn.style.animation = 'neonPulse 0.5s ease-in-out 5';
        
        setTimeout(() => {
            downloadBtn.innerHTML = originalContent;
            downloadBtn.disabled = false;
            downloadBtn.style.background = '';
            downloadBtn.style.animation = '';
            
            showRainbowNotification('Le CV PDF a été généré avec succès ! 📱✨', 'success', '#9B59B6');
            createDownloadEffect();
        }, 1500);
    }, 2000);
}

function createPDFGenerationEffect() {
    const downloadBtn = document.getElementById('downloadPDF');
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        const color = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
        
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: ${color};
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            animation: pdfParticleSpread 1.5s ease-out forwards;
            animation-delay: ${i * 0.1}s;
            border-radius: 50%;
            box-shadow: 0 0 10px ${color};
            pointer-events: none;
            z-index: 1000;
        `;
        
        downloadBtn.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    }
}

function createDownloadEffect() {
    const effect = document.createElement('div');
    effect.innerHTML = '📄✨';
    effect.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        font-size: 48px;
        transform: translate(-50%, -50%);
        animation: downloadSuccess 2s ease-out forwards;
        pointer-events: none;
        z-index: 10000;
    `;
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        document.body.removeChild(effect);
    }, 2000);
}

// NAVIGATION MOBILE COLORÉE
function initializeMobileRainbowNavigation() {
    createRainbowMobileButton();
    handleMobileNavEvents();
    handleMobileResize();
}

function createRainbowMobileButton() {
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    mobileMenuBtn.setAttribute('aria-label', 'Menu de navigation coloré');
    
    document.body.appendChild(mobileMenuBtn);
    
    mobileMenuBtn.addEventListener('click', function(e) {
        e.preventDefault();
        toggleMobileNavWithEffect();
    });
}

function toggleMobileNavWithEffect() {
    const sidebar = document.getElementById('rainbowNav');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    
    if (!sidebar || !mobileBtn) return;
    
    const isOpen = sidebar.classList.contains('mobile-open');
    
    if (isOpen) {
        closeMobileNavWithEffect();
    } else {
        openMobileNavWithEffect();
    }
}

function openMobileNavWithEffect() {
    const sidebar = document.getElementById('rainbowNav');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    
    sidebar.classList.add('mobile-open');
    mobileBtn.querySelector('i').className = 'fas fa-times';
    mobileBtn.style.transform = 'scale(1.2) rotate(180deg)';
    mobileBtn.style.background = 'linear-gradient(45deg, #FF6B6B, #E67E22)';
    
    // Effet d'ouverture spectaculaire
    createMobileNavOpenEffect();
    
    setTimeout(() => {
        mobileBtn.style.transform = 'scale(1.1)';
    }, 300);
}

function closeMobileNavWithEffect() {
    const sidebar = document.getElementById('rainbowNav');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    
    if (!sidebar || !mobileBtn) return;
    
    sidebar.classList.remove('mobile-open');
    mobileBtn.querySelector('i').className = 'fas fa-bars';
    mobileBtn.style.transform = 'scale(1.2) rotate(-180deg)';
    mobileBtn.style.background = 'linear-gradient(45deg, #FF6B6B, #4ECDC4)';
    
    setTimeout(() => {
        mobileBtn.style.transform = 'scale(1)';
    }, 300);
}

function createMobileNavOpenEffect() {
    const sidebar = document.getElementById('rainbowNav');
    
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        const color = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
        
        particle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: ${color};
            left: 0;
            top: ${Math.random() * 100}%;
            animation: mobileNavParticle 1s ease-out forwards;
            border-radius: 50%;
            box-shadow: 0 0 15px ${color};
            pointer-events: none;
            z-index: 1000;
        `;
        
        sidebar.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1000);
    }
}

function handleMobileNavEvents() {
    document.addEventListener('click', function(e) {
        const sidebar = document.getElementById('rainbowNav');
        const mobileBtn = document.querySelector('.mobile-menu-btn');
        
        if (!sidebar || !mobileBtn) return;
        
        if (!sidebar.contains(e.target) && !mobileBtn.contains(e.target)) {
            if (sidebar.classList.contains('mobile-open')) {
                closeMobileNavWithEffect();
            }
        }
    });
}

function handleMobileResize() {
    window.addEventListener('resize', function() {
        const mobileBtn = document.querySelector('.mobile-menu-btn');
        const sidebar = document.getElementById('rainbowNav');
        
        if (window.innerWidth > 1024) {
            if (mobileBtn) mobileBtn.style.display = 'none';
            if (sidebar) sidebar.classList.remove('mobile-open');
        } else {
            if (mobileBtn) mobileBtn.style.display = 'flex';
        }
    });
    
    // Déclencher une fois au chargement
    window.dispatchEvent(new Event('resize'));
}

// EFFETS INTERACTIFS ULTRA-COLORÉS
function initializeInteractiveHoverEffects() {
    // Cartes d'intérêt interactives
    const interetCards = document.querySelectorAll('.interet-neon-card');
    interetCards.forEach((card, index) => {
        const color = rainbowColors[index % rainbowColors.length];
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-20px) scale(1.1) rotate(5deg)';
            this.style.filter = 'brightness(1.3) saturate(1.5)';
            createHoverSparkles(this, color);
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.filter = '';
        });
    });
    
    // Liens sociaux interactifs
    const socialLinks = document.querySelectorAll('.social-rainbow-link');
    socialLinks.forEach((link, index) => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.3) rotate(360deg)';
            this.style.filter = 'brightness(1.5) hue-rotate(180deg)';
            createSocialEffect(this);
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.filter = '';
        });
    });
}

function createHoverSparkles(element, color) {
    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: ${color};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: hoverSparkle 1s ease-out forwards;
            box-shadow: 0 0 10px ${color};
            pointer-events: none;
            z-index: 1000;
        `;
        
        element.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1000);
    }
}

function createSocialEffect(element) {
    const effect = document.createElement('div');
    effect.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 0;
        height: 0;
        border: 2px solid currentColor;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: socialRipple 1s ease-out forwards;
        pointer-events: none;
        z-index: 999;
    `;
    
    element.appendChild(effect);
    
    setTimeout(() => {
        if (effect.parentNode) {
            effect.parentNode.removeChild(effect);
        }
    }, 1000);
}

// CLICS COLORÉS
function initializeColorfulClicks() {
    document.addEventListener('click', function(e) {
        createClickEffect(e.clientX, e.clientY);
    });
}

function createClickEffect(x, y) {
    const colors = ['#FF6B6B', '#4ECDC4', '#F7B801', '#9B59B6'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 4px;
            height: 4px;
            background: ${color};
            border-radius: 50%;
            animation: clickParticle 0.8s ease-out forwards;
            pointer-events: none;
            z-index: 10000;
            box-shadow: 0 0 10px ${color};
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 800);
    }
}

// ANIMATIONS DE FOND
function startBackgroundAnimations() {
    // Animation du fond principal
    const animatedBg = document.querySelector('.animated-background');
    if (animatedBg) {
        setInterval(() => {
            const randomColors = shuffleArray([...rainbowColors]).slice(0, 3);
            animatedBg.style.background = `linear-gradient(45deg, ${randomColors.join(', ')})`;
        }, 5000);
    }
    
    // Mise à jour continue des particules
    setInterval(() => {
        updateParticleSystem();
    }, 10000);
}

function updateParticleSystem() {
    const container = document.getElementById('particlesContainer');
    if (!container) return;
    
    // Nettoyer les anciennes particules
    const oldParticles = container.querySelectorAll('.color-particle');
    oldParticles.forEach((particle, index) => {
        if (index % 3 === 0) { // Garder 2/3 des particules
            particle.remove();
        }
    });
    
    // Ajouter de nouvelles particules
    for (let i = 0; i < 10; i++) {
        createRainbowParticle(container);
    }
}

// MODE ARC-EN-CIEL ULTIME
function enableRainbowMode() {
    console.log('🌈 MODE ARC-EN-CIEL ACTIVÉ ! 🌈');
    
    // Ajouter des animations supplémentaires
    document.body.style.animation = 'rainbowGlow 10s ease-in-out infinite';
    
    // Notifications périodiques colorées
    setTimeout(() => {
        showRainbowNotification('Bienvenue dans l\'univers ultra-coloré de Mathilde ! 🎨✨', 'info', '#FF6B6B');
    }, 2000);
    
    setTimeout(() => {
        showRainbowNotification('Chaque couleur raconte une histoire unique ! 🌟', 'info', '#4ECDC4');
    }, 8000);
    
    // Effet de survol global
    document.addEventListener('mousemove', throttle(createMouseTrail, 100));
}

function createMouseTrail(e) {
    const trail = document.createElement('div');
    const color = rainbowColors[Math.floor(Math.random() * rainbowColors.length)];
    
    trail.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 6px;
        height: 6px;
        background: ${color};
        border-radius: 50%;
        animation: mouseTrail 1s ease-out forwards;
        pointer-events: none;
        z-index: 9999;
        box-shadow: 0 0 10px ${color};
    `;
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        if (trail.parentNode) {
            trail.parentNode.removeChild(trail);
        }
    }, 1000);
}

// NOTIFICATIONS ARC-EN-CIEL
function showRainbowNotification(message, type = 'info', color = '#FF6B6B') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.rainbow-notification');
    existingNotifications.forEach(notif => notif.remove());
    
    const notification = document.createElement('div');
    notification.className = 'rainbow-notification';
    notification.style.setProperty('--notif-color', color);
    
    const icons = {
        success: 'check-circle',
        error: 'exclamation-triangle',
        info: 'info-circle'
    };
    
    notification.innerHTML = `
        <div style="display: flex; align-items: flex-start; gap: 12px;">
            <i class="fas fa-${icons[type]}" style="margin-top: 2px; flex-shrink: 0;"></i>
            <span style="line-height: 1.4;">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Effet de particules
    createNotificationParticles(notification, color);
    
    // Animation de sortie
    setTimeout(() => {
        notification.classList.remove('show');
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 400);
    }, 5000);
}

function createNotificationParticles(notification, color) {
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: ${color};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: notificationParticle 2s ease-out forwards;
            box-shadow: 0 0 8px ${color};
            pointer-events: none;
            z-index: 1000;
        `;
        
        notification.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    }
}

// FONCTIONS UTILITAIRES
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// CSS ANIMATIONS DYNAMIQUES
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes explode {
        0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        100% { 
            transform: translate(calc(-50% + cos(var(--angle)) * var(--distance)), calc(-50% + sin(var(--angle)) * var(--distance))) scale(0); 
            opacity: 0; 
        }
    }
    
    @keyframes trailEffect {
        0% { transform: translateX(-100%); opacity: 0; }
        50% { opacity: 1; }
        100% { transform: translateX(500%); opacity: 0; }
    }
    
    @keyframes haloExpand {
        0% { transform: scale(1); opacity: 1; }
        100% { transform: scale(3); opacity: 0; }
    }
    
    @keyframes confettiFall {
        0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
        100% { transform: translateY(400px) rotate(720deg); opacity: 0; }
    }
    
    @keyframes accessibilityPulse {
        0% { width: 0; height: 0; opacity: 1; }
        50% { width: 200px; height: 200px; opacity: 0.5; }
        100% { width: 400px; height: 400px; opacity: 0; }
    }
    
    @keyframes sectionParticleFloat {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(-200px) scale(0); opacity: 0; }
    }
    
    @keyframes skillSparkle {
        0% { transform: translateY(-50%) scale(1); opacity: 1; }
        100% { transform: translateY(-100px) scale(0); opacity: 0; }
    }
    
    @keyframes inputParticleFloat {
        0% { transform: translateY(0) scale(1); opacity: 1; }
        100% { transform: translateY(-50px) scale(0); opacity: 0; }
    }
    
    @keyframes formSubmissionParticle {
        0% { transform: scale(1) rotate(0deg); opacity: 1; }
        100% { transform: scale(0) rotate(360deg) translateY(-100px); opacity: 0; }
    }
    
    @keyframes successConfetti {
        0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
    }
    
    @keyframes pdfParticleSpread {
        0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        100% { transform: translate(calc(-50% + ${Math.random() * 200 - 100}px), calc(-50% + ${Math.random() * 200 - 100}px)) scale(0); opacity: 0; }
    }
    
    @keyframes downloadSuccess {
        0% { transform: translate(-50%, -50%) scale(0) rotate(0deg); opacity: 1; }
        50% { transform: translate(-50%, -50%) scale(1.5) rotate(180deg); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(0) rotate(360deg); opacity: 0; }
    }
    
    @keyframes mobileNavParticle {
        0% { transform: translateX(0) scale(1); opacity: 1; }
        100% { transform: translateX(200px) scale(0); opacity: 0; }
    }
    
    @keyframes hoverSparkle {
        0% { transform: scale(1) rotate(0deg); opacity: 1; }
        100% { transform: scale(0) rotate(180deg) translateY(-30px); opacity: 0; }
    }
    
    @keyframes socialRipple {
        0% { width: 0; height: 0; opacity: 1; }
        100% { width: 100px; height: 100px; opacity: 0; }
    }
    
    @keyframes clickParticle {
        0% { transform: scale(1); opacity: 1; }
        100% { transform: scale(0) translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px); opacity: 0; }
    }
    
    @keyframes mouseTrail {
        0% { transform: scale(1); opacity: 0.8; }
        100% { transform: scale(0); opacity: 0; }
    }
    
    @keyframes notificationParticle {
        0% { transform: scale(1) rotate(0deg); opacity: 1; }
        100% { transform: scale(0) rotate(360deg) translateY(-50px); opacity: 0; }
    }
    
    @keyframes shakeInput {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;

document.head.appendChild(dynamicStyles);

// MESSAGE DE DÉMARRAGE SPECTACULAIRE
console.log(`
    🌈✨ CV ULTRA-COLORÉ ET DYNAMIQUE ✨🌈
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    🚀 Toutes les fonctionnalités chargées !
    🎨 Système de particules arc-en-ciel : ✅
    🌟 Navigation spectaculaire : ✅  
    💫 Animations ultra-dynamiques : ✅
    🎭 Thème coloré interactif : ✅
    ✨ Effets visuels impressionnants : ✅
    🎪 Mode arc-en-ciel ultime : ✅
    ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    Préparez-vous pour une expérience visuelle inoubliable ! 🎆
`);