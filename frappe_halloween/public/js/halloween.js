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
        
        // Start lightning effects
        this.startLightningEffects();
        
        // Add special date effects
        this.addSpecialDateEffects();
        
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
            // Create audio context but don't start it yet (browser policy)
            this.audioContext = null;
            this.audioInitialized = false;
            
            this.sounds = {
                hover: () => this.createTone(200, 0.1, 0.08),
                click: () => this.createTone(300, 0.2, 0.15),
                thunder: () => this.createThunderSound()
            };
            
            // Initialize audio on first user interaction
            this.initAudioOnInteraction();
            
        } catch (e) {
            console.log('Audio not available');
        }
    }

    initAudioOnInteraction() {
        const initAudio = () => {
            if (!this.audioInitialized) {
                try {
                    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
                    this.audioInitialized = true;
                    console.log('🎃 Halloween audio initialized! Thunder sounds enabled.');
                    
                    // Remove the event listeners after initialization
                    document.removeEventListener('click', initAudio);
                    document.removeEventListener('keydown', initAudio);
                    document.removeEventListener('touchstart', initAudio);
                } catch (e) {
                    console.log('Could not initialize audio context');
                }
            }
        };

        // Listen for any user interaction to initialize audio
        document.addEventListener('click', initAudio, { once: true });
        document.addEventListener('keydown', initAudio, { once: true });
        document.addEventListener('touchstart', initAudio, { once: true });
    }

    createTone(frequency, duration, volume) {
        if (!this.audioContext || !this.audioInitialized) return;
        
        try {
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
        } catch (e) {
            console.log('Tone creation error:', e);
        }
    }

    playSound(soundName) {
        if (this.sounds[soundName] && this.isEnabled && this.audioInitialized) {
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
        
        // Add lightning effect occasionally  
        setInterval(() => {
            if (Math.random() < 0.05) { // 5% chance every interval
                this.createLightningEffect();
            }
        }, 10000);
        
        // Add random lightning effects
        this.startLightningEffects();
    }

    startLightningEffects() {
        // Create lightning overlay if it doesn't exist
        if (!document.querySelector('.lightning-overlay')) {
            const lightningOverlay = document.createElement('div');
            lightningOverlay.className = 'lightning-overlay';
            document.body.appendChild(lightningOverlay);
        }
        
        // Start random lightning effects
        const lightningInterval = () => {
            // Random interval between 8-25 seconds
            const nextStrike = Math.random() * 17000 + 8000;
            
            setTimeout(() => {
                this.createLightningEffect();
                lightningInterval(); // Schedule next strike
            }, nextStrike);
        };
        
        // Start the lightning cycle
        lightningInterval();
    }

    createLightningEffect() {
        const lightningOverlay = document.querySelector('.lightning-overlay');
        if (!lightningOverlay) return;
        
        // Add lightning effects to different elements
        const effectTypes = Math.floor(Math.random() * 3) + 1;
        
        // Always trigger the main overlay effect
        lightningOverlay.classList.add('active');
        
        // Add body flicker effect
        document.body.classList.add('lightning-active');
        
        // Randomly add card lightning effects
        if (effectTypes >= 2) {
            const cards = document.querySelectorAll('.layout-main-section, .frappe-card, .form-layout');
            const randomCards = Array.from(cards).sort(() => 0.5 - Math.random()).slice(0, 3);
            randomCards.forEach(card => {
                card.classList.add('lightning-active');
            });
        }
        
        // Create subtle screen flash
        if (effectTypes >= 3) {
            this.createScreenFlash();
        }
        
        // Remove all lightning classes after animation completes
        setTimeout(() => {
            lightningOverlay.classList.remove('active');
            document.body.classList.remove('lightning-active');
            
            // Remove from all elements
            document.querySelectorAll('.lightning-active').forEach(element => {
                element.classList.remove('lightning-active');
            });
        }, 800);
        
        // Play thunder sound (if enabled)
        this.playThunderSound();
    }
    
    createScreenFlash() {
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            background: rgba(255, 255, 255, 0.15) !important;
            pointer-events: none !important;
            z-index: 2 !important;
            opacity: 0 !important;
        `;
        
        document.body.appendChild(flash);
        
        // Quick flash animation
        flash.animate([
            { opacity: 0 },
            { opacity: 1 },
            { opacity: 0 },
            { opacity: 0.7 },
            { opacity: 0 }
        ], {
            duration: 300,
            easing: 'ease-in-out'
        }).onfinish = () => {
            if (flash.parentNode) {
                flash.parentNode.removeChild(flash);
            }
        };
    }
    
    createThunderSound() {
        if (!this.audioContext || !this.audioInitialized || !this.isEnabled) return;
        
        try {
            // Create multiple oscillators for richer thunder sound
            const oscillators = [];
            const gainNodes = [];
            const filters = [];
            
            // Create 3 layers of thunder sound
            for (let i = 0; i < 3; i++) {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                const filter = this.audioContext.createBiquadFilter();
                
                oscillator.connect(filter);
                filter.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                
                // Different frequencies for each layer
                const baseFreq = [40, 80, 120][i];
                oscillator.frequency.setValueAtTime(baseFreq, this.audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(baseFreq * 0.5, this.audioContext.currentTime + 1.5);
                oscillator.type = ['sawtooth', 'square', 'triangle'][i];
                
                // Filter settings
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(300 - (i * 50), this.audioContext.currentTime);
                filter.Q.setValueAtTime(1, this.audioContext.currentTime);
                
                // Volume envelope with different intensities
                const maxVolume = [0.15, 0.1, 0.08][i];
                gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                gainNode.gain.linearRampToValueAtTime(maxVolume, this.audioContext.currentTime + 0.1);
                gainNode.gain.exponentialRampToValueAtTime(maxVolume * 0.7, this.audioContext.currentTime + 0.3);
                gainNode.gain.exponentialRampToValueAtTime(maxVolume * 0.3, this.audioContext.currentTime + 0.8);
                gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 1.5);
                
                oscillators.push(oscillator);
                gainNodes.push(gainNode);
                filters.push(filter);
            }
            
            // Start all oscillators
            const startTime = this.audioContext.currentTime;
            const stopTime = startTime + 1.5;
            
            oscillators.forEach((osc, index) => {
                // Slight delay for each layer
                osc.start(startTime + (index * 0.05));
                osc.stop(stopTime);
            });
            
            console.log('⚡ Thunder sound played!');
            
        } catch (e) {
            console.log('Thunder sound error:', e);
        }
    }

    playThunderSound() {
        this.createThunderSound();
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
        console.log('- FrappeHalloweenTheme.testThunder() - Test thunder sound');
        console.log('- FrappeHalloweenTheme.createLightningEffect() - Test lightning effect');
        
        // Add test methods
        halloweenTheme.testThunder = function() {
            console.log('🌩️ Testing thunder sound...');
            if (!this.audioInitialized) {
                console.log('⚠️ Audio not initialized. Click anywhere on the page first!');
                return;
            }
            this.createThunderSound();
        };
        
        halloweenTheme.testLightning = function() {
            console.log('⚡ Testing lightning effect...');
            this.createLightningEffect();
        };
    }
})();

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FrappeHalloweenTheme;
}