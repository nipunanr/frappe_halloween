/**
 * Frappe Halloween Theme JavaScript
 * Animated Halloween Elements and Interactive Effects
 */

// Halloween Theme Controller
class FrappeHalloweenTheme {
    constructor() {
        this.isEnabled = true;
        this.decorations = [];
        this.sounds = {};
        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        console.log('🎃 Frappe Halloween Theme Activated! 👻');
        
        // Apply theme immediately
        this.applyHalloweenTheme();
        
        // Add halloween decorations
        this.addHalloweenDecorations();
        
        // Add interactive effects
        this.addInteractiveEffects();
        
        // Add sound effects (optional)
        this.initSoundEffects();
        
        // Add particle effects
        this.addParticleEffects();
        
        // Monitor for new content
        this.observeContentChanges();
    }

    applyHalloweenTheme() {
        // Add halloween class to body
        document.body.classList.add('halloween-theme');
        
        // Create style element for dynamic styles
        const style = document.createElement('style');
        style.id = 'halloween-dynamic-styles';
        style.textContent = `
            .halloween-theme {
                position: relative;
                overflow-x: hidden;
            }
        `;
        document.head.appendChild(style);
    }

    addHalloweenDecorations() {
        const decorationTypes = ['🎃', '👻', '🦇', '🕷️', '🕸️', '💀', '🌙', '⭐'];
        const positions = [
            { top: '10%', left: '5%' },
            { top: '20%', right: '8%' },
            { top: '60%', left: '3%' },
            { top: '80%', right: '5%' },
            { top: '40%', left: '90%' },
            { top: '70%', right: '90%' }
        ];

        positions.forEach((pos, index) => {
            const decoration = document.createElement('div');
            decoration.className = `halloween-decoration halloween-${index % 3 === 0 ? 'pumpkin' : index % 3 === 1 ? 'ghost' : 'bat'}`;
            decoration.textContent = decorationTypes[index % decorationTypes.length];
            
            // Apply position
            Object.keys(pos).forEach(key => {
                decoration.style[key] = pos[key];
            });
            
            // Add random animation delay
            decoration.style.animationDelay = `${Math.random() * 2}s`;
            
            document.body.appendChild(decoration);
            this.decorations.push(decoration);
        });
    }

    addInteractiveEffects() {
        // Add hover effects to cards
        const cards = document.querySelectorAll('.card, .frappe-card, .widget');
        cards.forEach(card => {
            card.addEventListener('mouseenter', this.onCardHover.bind(this));
            card.addEventListener('mouseleave', this.onCardLeave.bind(this));
        });

        // Add click effects to buttons
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('click', this.onButtonClick.bind(this));
        });

        // Add spooky cursor trail
        document.addEventListener('mousemove', this.createCursorTrail.bind(this));
    }

    onCardHover(event) {
        const card = event.currentTarget;
        
        // Create floating ghost effect
        const ghost = document.createElement('div');
        ghost.textContent = '👻';
        ghost.style.position = 'absolute';
        ghost.style.pointerEvents = 'none';
        ghost.style.fontSize = '1.5rem';
        ghost.style.opacity = '0.8';
        ghost.style.zIndex = '1001';
        ghost.style.animation = 'float 2s ease-in-out';
        
        const rect = card.getBoundingClientRect();
        ghost.style.left = `${rect.right - 30}px`;
        ghost.style.top = `${rect.top - 10}px`;
        
        document.body.appendChild(ghost);
        
        // Remove ghost after animation
        setTimeout(() => {
            if (ghost.parentNode) {
                ghost.parentNode.removeChild(ghost);
            }
        }, 2000);
        
        // Play hover sound
        this.playSound('hover');
    }

    onCardLeave(event) {
        // Add subtle glow effect that fades out
        const card = event.currentTarget;
        card.style.transition = 'all 0.5s ease';
        card.style.boxShadow = '0 0 20px rgba(255, 107, 53, 0.6)';
        
        setTimeout(() => {
            card.style.boxShadow = '';
        }, 500);
    }

    onButtonClick(event) {
        const button = event.currentTarget;
        
        // Create pumpkin burst effect
        const pumpkins = ['🎃', '🧡', '✨'];
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const pumpkin = document.createElement('div');
                pumpkin.textContent = pumpkins[i % pumpkins.length];
                pumpkin.style.position = 'absolute';
                pumpkin.style.pointerEvents = 'none';
                pumpkin.style.fontSize = '1.2rem';
                pumpkin.style.zIndex = '1002';
                
                const rect = button.getBoundingClientRect();
                const angle = (Math.PI * 2 * i) / 3;
                const distance = 50;
                
                pumpkin.style.left = `${rect.left + rect.width/2}px`;
                pumpkin.style.top = `${rect.top + rect.height/2}px`;
                
                document.body.appendChild(pumpkin);
                
                // Animate burst
                pumpkin.animate([
                    { 
                        transform: 'translate(0, 0) scale(1)', 
                        opacity: 1 
                    },
                    { 
                        transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0.5)`, 
                        opacity: 0 
                    }
                ], {
                    duration: 800,
                    easing: 'ease-out'
                }).onfinish = () => {
                    if (pumpkin.parentNode) {
                        pumpkin.parentNode.removeChild(pumpkin);
                    }
                };
            }, i * 100);
        }
        
        // Play click sound
        this.playSound('click');
    }

    createCursorTrail(event) {
        // Limit trail creation to avoid performance issues
        if (Math.random() > 0.1) return;
        
        const trail = document.createElement('div');
        const trailEmojis = ['✨', '🔮', '💫', '🌟'];
        trail.textContent = trailEmojis[Math.floor(Math.random() * trailEmojis.length)];
        
        trail.style.position = 'fixed';
        trail.style.left = `${event.clientX}px`;
        trail.style.top = `${event.clientY}px`;
        trail.style.pointerEvents = 'none';
        trail.style.fontSize = '0.8rem';
        trail.style.zIndex = '999';
        trail.style.opacity = '0.7';
        
        document.body.appendChild(trail);
        
        // Fade out trail
        trail.animate([
            { opacity: 0.7, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(0.5) translateY(-20px)' }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => {
            if (trail.parentNode) {
                trail.parentNode.removeChild(trail);
            }
        };
    }

    addParticleEffects() {
        // Create floating particles
        setInterval(() => {
            if (this.decorations.length < 20) { // Limit particles
                this.createFloatingParticle();
            }
        }, 5000);
    }

    createFloatingParticle() {
        const particles = ['🍂', '🕷️', '🌙', '⭐', '💀'];
        const particle = document.createElement('div');
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        
        particle.style.position = 'fixed';
        particle.style.left = `${Math.random() * window.innerWidth}px`;
        particle.style.top = `${window.innerHeight + 50}px`;
        particle.style.pointerEvents = 'none';
        particle.style.fontSize = '1rem';
        particle.style.zIndex = '998';
        particle.style.opacity = '0.6';
        
        document.body.appendChild(particle);
        
        // Animate upward float
        particle.animate([
            { 
                transform: 'translateY(0px) rotate(0deg)',
                opacity: 0.6
            },
            { 
                transform: `translateY(-${window.innerHeight + 100}px) rotate(360deg)`,
                opacity: 0
            }
        ], {
            duration: 15000 + Math.random() * 10000,
            easing: 'linear'
        }).onfinish = () => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        };
    }

    initSoundEffects() {
        // Initialize web audio context for sound effects (optional)
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.sounds = {
                hover: this.createTone(200, 0.1, 0.05),
                click: this.createTone(300, 0.2, 0.1)
            };
        } catch (e) {
            console.log('Audio not available');
        }
    }

    createTone(frequency, duration, volume) {
        return () => {
            if (!this.audioContext) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + duration);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + duration);
        };
    }

    playSound(soundName) {
        if (this.sounds[soundName] && this.isEnabled) {
            this.sounds[soundName]();
        }
    }

    observeContentChanges() {
        // Watch for dynamically added content
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.addedNodes.length > 0) {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            this.applyEffectsToNewContent(node);
                        }
                    });
                }
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    applyEffectsToNewContent(element) {
        // Apply effects to newly added cards
        const cards = element.querySelectorAll('.card, .frappe-card, .widget');
        cards.forEach(card => {
            card.addEventListener('mouseenter', this.onCardHover.bind(this));
            card.addEventListener('mouseleave', this.onCardLeave.bind(this));
        });

        // Apply effects to newly added buttons
        const buttons = element.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('click', this.onButtonClick.bind(this));
        });
    }

    // Special Halloween date effects
    addSpecialDateEffects() {
        const today = new Date();
        const isHalloween = today.getMonth() === 9 && today.getDate() === 31; // October 31
        
        if (isHalloween) {
            // Extra spooky effects for Halloween day
            this.addExtraSpookyEffects();
        }
    }

    addExtraSpookyEffects() {
        // Add more intense effects for Halloween day
        document.body.style.filter = 'hue-rotate(10deg) saturate(1.2)';
        
        // Add thunder effect occasionally
        setInterval(() => {
            if (Math.random() < 0.05) { // 5% chance every interval
                this.createThunderEffect();
            }
        }, 10000);
    }

    createThunderEffect() {
        const flash = document.createElement('div');
        flash.style.position = 'fixed';
        flash.style.top = '0';
        flash.style.left = '0';
        flash.style.width = '100%';
        flash.style.height = '100%';
        flash.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
        flash.style.pointerEvents = 'none';
        flash.style.zIndex = '9999';
        flash.style.opacity = '0';
        
        document.body.appendChild(flash);
        
        // Flash effect
        flash.animate([
            { opacity: 0 },
            { opacity: 0.8 },
            { opacity: 0 },
            { opacity: 0.5 },
            { opacity: 0 }
        ], {
            duration: 500,
            easing: 'ease-in-out'
        }).onfinish = () => {
            if (flash.parentNode) {
                flash.parentNode.removeChild(flash);
            }
        };
    }

    // Public methods for controlling the theme
    enable() {
        this.isEnabled = true;
        document.body.classList.add('halloween-theme');
    }

    disable() {
        this.isEnabled = false;
        document.body.classList.remove('halloween-theme');
        // Clean up decorations
        this.decorations.forEach(decoration => {
            if (decoration.parentNode) {
                decoration.parentNode.removeChild(decoration);
            }
        });
        this.decorations = [];
    }

    toggle() {
        if (this.isEnabled) {
            this.disable();
        } else {
            this.enable();
        }
    }
}

// Initialize Halloween Theme
let halloweenTheme;

// Auto-initialize when script loads
(function() {
    // Check if we're in the correct environment
    if (typeof window !== 'undefined' && typeof document !== 'undefined') {
        halloweenTheme = new FrappeHalloweenTheme();
        
        // Make theme controller available globally
        window.FrappeHalloweenTheme = halloweenTheme;
        
        // Add console commands for theme control
        console.log('🎃 Halloween Theme Commands:');
        console.log('- FrappeHalloweenTheme.disable() - Disable Halloween theme');
        console.log('- FrappeHalloweenTheme.enable() - Enable Halloween theme');
        console.log('- FrappeHalloweenTheme.toggle() - Toggle Halloween theme');
    }
})();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FrappeHalloweenTheme;
}