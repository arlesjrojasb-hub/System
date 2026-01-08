// Global audio control
let audioStarted = false;

// Device mode detection and application
function applyDeviceMode() {
    const deviceType = localStorage.getItem('deviceType');
    if (deviceType === 'mobile') {
        document.body.classList.add('mobile-mode');
    } else if (deviceType === 'desktop') {
        document.body.classList.add('desktop-mode');
    }
}

// Apply device mode on page load
document.addEventListener('DOMContentLoaded', () => {
    applyDeviceMode();
});

function startAudio() {
    if (!audioStarted) {
        const audio = document.getElementById('ambientSound');
        if (audio) {
            // Set volume to a comfortable level (higher as requested)
            audio.volume = 0.6;
            audio.loop = true;
            
            // Fade in the audio smoothly
            audio.play().then(() => {
                fadeInAudio();
                audioStarted = true;
            }).catch(e => {
                console.log('Audio autoplay prevented - will start on user interaction');
                createAudioIndicator();
            });
        }
    }
}

// Smooth fade in for audio
function fadeInAudio() {
    const audio = document.getElementById('ambientSound');
    if (audio) {
        audio.volume = 0;
        let volume = 0;
        const fadeInterval = setInterval(() => {
            if (volume < 0.6) {
                volume += 0.03;
                audio.volume = volume;
            } else {
                clearInterval(fadeInterval);
            }
        }, 100);
    }
}

// Create audio indicator when autoplay is blocked
function createAudioIndicator() {
    const indicator = document.createElement('div');
    indicator.innerHTML = '🔊 Click to enable ambient audio';
    indicator.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 255, 255, 0.1);
        border: 1px solid #00ffff;
        color: #00ffff;
        padding: 0.5rem 1rem;
        font-family: 'Courier Prime', monospace;
        font-size: 0.8rem;
        cursor: pointer;
        z-index: 10000;
        border-radius: 3px;
        transition: all 0.3s ease;
    `;
    
    indicator.onmouseenter = () => {
        indicator.style.background = 'rgba(0, 255, 255, 0.2)';
    };
    
    indicator.onmouseleave = () => {
        indicator.style.background = 'rgba(0, 255, 255, 0.1)';
    };
    
    indicator.onclick = () => {
        startAudio();
        indicator.style.opacity = '0';
        setTimeout(() => {
            if (indicator.parentNode) {
                document.body.removeChild(indicator);
            }
        }, 300);
    };
    
    document.body.appendChild(indicator);
    
    // Auto-remove after 15 seconds
    setTimeout(() => {
        if (indicator.parentNode) {
            indicator.style.opacity = '0';
            setTimeout(() => {
                if (indicator.parentNode) {
                    document.body.removeChild(indicator);
                }
            }, 300);
        }
    }, 15000);
}

// Add click listener to start audio on first interaction
document.addEventListener('click', startAudio, { once: true });

// FIXED NAVIGATION - Specific page returns, only first page exits
function goToYes() {
    startAudio();
    window.location.href = 'second-question.html';
}

function goToNo() {
    startAudio();
    forceExit(); // NO always exits
}

function goToExit() {
    startAudio();
    forceExit(); // NO always exits
}

function goToInfo() {
    startAudio();
    trackPageVisit('info-section');
    window.location.href = 'important.html';
}

function exitSystem() {
    startAudio();
    forceExit(); // ERROR always exits
}

function goToImportant() {
    startAudio();
    trackPageVisit('important.html');
    window.location.href = 'important.html';
}

function goToCosmology() {
    startAudio();
    trackPageVisit('cosmology.html');
    window.location.href = 'cosmology.html';
}

function goToIndividuals() {
    startAudio();
    trackPageVisit('individuals.html');
    window.location.href = 'individuals.html';
}

function goToLycoria() {
    startAudio();
    trackPageVisit('lycoria.html');
    window.location.href = 'lycoria.html';
}

function goToCredits() {
    startAudio();
    trackPageVisit('credits.html');
    window.location.href = 'credits.html';
}

function goToA03() {
    startAudio();
    trackPageVisit('a03.html');
    window.location.href = 'a03.html';
}

function goToVesper() {
    startAudio();
    trackPageVisit('vesper.html');
    window.location.href = 'vesper.html';
}

function goToPowerSystem() {
    startAudio();
    trackPageVisit('power-system.html');
    window.location.href = 'power-system.html';
}

function goToCosmicErrors() {
    startAudio();
    trackPageVisit('cosmic-errors.html');
    window.location.href = 'cosmic-errors.html';
}

function goToUniqueAbilities() {
    startAudio();
    trackPageVisit('unique-abilities.html');
    window.location.href = 'unique-abilities.html';
}

function goToImmortalityTypes() {
    startAudio();
    trackPageVisit('immortality-types.html');
    window.location.href = 'immortality-types.html';
}

function goToManaSystem() {
    startAudio();
    trackPageVisit('mana-system.html');
    window.location.href = 'mana-system.html';
}

function goToRacesMap() {
    startAudio();
    trackPageVisit('races-map.html');
    window.location.href = 'races-map.html';
}

function goToAccess() {
    startAudio();
    window.location.href = 'loading.html';
}

function goToAccessMenu() {
    startAudio();
    window.location.href = 'access-menu.html';
}

// Page tracking system
function trackPageVisit(page) {
    let visited = JSON.parse(localStorage.getItem('visitedPages') || '[]');
    if (!visited.includes(page)) {
        visited.push(page);
        localStorage.setItem('visitedPages', JSON.stringify(visited));
    }
}

// Specific navigation functions - no history needed
function goToIndex() {
    window.location.href = 'index.html';
}

function goToSecondQuestion() {
    window.location.href = 'second-question.html';
}

// Force exit function - multiple methods for true exit
function forceExit() {
    startAudio();
    
    // Try multiple exit strategies
    try {
        // Method 1: Close window
        window.close();
    } catch(e) {
        try {
            // Method 2: Navigate away from site
            window.location.href = 'https://www.google.com';
        } catch(e) {
            try {
                // Method 3: Navigate to blank
                window.location.href = 'about:blank';
            } catch(e) {
                try {
                    // Method 4: History back
                    window.history.back();
                } catch(e) {
                    // Method 5: Replace with exit page
                    window.location.replace('exit.html');
                }
            }
        }
    }
}

// Button repositioning DISABLED - buttons stay static
function repositionRandomButtons() {
    // DISABLED - buttons no longer move
    return;
}

function startButtonRearrangement() {
    // DISABLED - no automatic button movement
    return;
}

function rearrangeIndividualsButtons() {
    // DISABLED - buttons stay in place
    return;
}

function repositionRandomButtonsEnhanced() {
    // DISABLED - no enhanced repositioning
    return;
}

// Enhanced exit system function
function performExit() {
    setTimeout(() => {
        forceExit();
    }, 3000);
}

// Initialize functions when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Apply device mode
    applyDeviceMode();
    
    // Button repositioning DISABLED - buttons stay static
    
    // Add glitch effect
    addGlitchEffect();
});

// Device mode detection and application
function applyDeviceMode() {
    const deviceType = localStorage.getItem('deviceType');
    
    if (deviceType === 'mobile') {
        document.body.classList.add('mobile-mode');
        // Adjust mobile-specific behaviors
        adjustForMobile();
    } else if (deviceType === 'desktop') {
        document.body.classList.add('desktop-mode');
        // Adjust desktop-specific behaviors
        adjustForDesktop();
    }
}

function adjustForMobile() {
    // Mobile-specific adjustments
    const randomContainer = document.querySelector('.random-container');
    if (randomContainer) {
        // Convert absolute positioned buttons to grid layout
        const buttons = randomContainer.querySelectorAll('.random-button');
        buttons.forEach(button => {
            button.style.position = 'relative';
            button.style.top = 'auto';
            button.style.left = 'auto';
        });
    }
}

function adjustForDesktop() {
    // Desktop-specific adjustments - keep absolute positioning
    const randomContainer = document.querySelector('.random-container');
    if (randomContainer) {
        const buttons = randomContainer.querySelectorAll('.random-button');
        buttons.forEach((button, index) => {
            if (!button.style.top || !button.style.left) {
                // Assign random positions if not already set
                button.style.top = Math.random() * 80 + 10 + '%';
                button.style.left = Math.random() * 80 + 10 + '%';
            }
        });
    }
}

// Glitch effect for text
function addGlitchEffect() {
    const glitchElements = document.querySelectorAll('.glitch-text');
    glitchElements.forEach(element => {
        element.setAttribute('data-text', element.textContent);
    });
}
// ===== ENHANCED ANIMATION SYSTEM =====

// Random glitch effects
function triggerRandomGlitch() {
    const elements = document.querySelectorAll('.cosmic-button, .corner-button, .info-button, .system-prompt');
    const randomElement = elements[Math.floor(Math.random() * elements.length)];
    
    if (randomElement) {
        randomElement.style.animation = 'none';
        randomElement.offsetHeight; // Trigger reflow
        randomElement.style.animation = 'button-hover-glitch 0.3s ease-out';
        
        setTimeout(() => {
            randomElement.style.animation = '';
        }, 300);
    }
}

// Screen flicker effect
function screenFlicker() {
    document.body.style.filter = 'brightness(1.2) contrast(1.1)';
    setTimeout(() => {
        document.body.style.filter = 'brightness(0.9) contrast(0.9)';
    }, 50);
    setTimeout(() => {
        document.body.style.filter = '';
    }, 100);
}

// Random text corruption
function corruptText() {
    const textElements = document.querySelectorAll('.glitch-text, .credits-text');
    textElements.forEach(element => {
        const originalText = element.textContent;
        const corruptChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        let corruptedText = '';
        
        for (let i = 0; i < originalText.length; i++) {
            if (Math.random() < 0.1) {
                corruptedText += corruptChars[Math.floor(Math.random() * corruptChars.length)];
            } else {
                corruptedText += originalText[i];
            }
        }
        
        element.textContent = corruptedText;
        
        setTimeout(() => {
            element.textContent = originalText;
        }, 100);
    });
}

// Matrix rain effect - PERMANENT
function createPermanentMatrixRain() {
    const matrixContainer = document.createElement('div');
    matrixContainer.id = 'permanent-matrix';
    matrixContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 0;
        overflow: hidden;
    `;
    
    // Create more drops for better coverage
    for (let i = 0; i < 30; i++) {
        createMatrixDrop(matrixContainer, i);
    }
    
    document.body.appendChild(matrixContainer);
}

function createMatrixDrop(container, index) {
    const drop = document.createElement('div');
    const chars = '01';
    drop.textContent = chars[Math.floor(Math.random() * chars.length)];
    drop.style.cssText = `
        position: absolute;
        color: rgba(0, 255, 255, ${0.1 + Math.random() * 0.3});
        font-family: 'Courier Prime', monospace;
        font-size: ${10 + Math.random() * 8}px;
        left: ${Math.random() * 100}%;
        animation: matrix-fall-permanent ${4 + Math.random() * 4}s linear infinite;
        animation-delay: ${Math.random() * 4}s;
    `;
    
    container.appendChild(drop);
    
    // Recreate drop when animation ends
    drop.addEventListener('animationiteration', () => {
        drop.textContent = chars[Math.floor(Math.random() * chars.length)];
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDuration = (4 + Math.random() * 4) + 's';
    });
}

// Add permanent matrix fall animation
const permanentMatrixStyle = document.createElement('style');
permanentMatrixStyle.textContent = `
    @keyframes matrix-fall-permanent {
        0% { 
            transform: translateY(-100vh); 
            opacity: 0; 
        }
        10% { 
            opacity: 1; 
        }
        90% { 
            opacity: 1; 
        }
        100% { 
            transform: translateY(100vh); 
            opacity: 0; 
        }
    }
`;
document.head.appendChild(permanentMatrixStyle);

// Add matrix fall animation
const matrixStyle = document.createElement('style');
matrixStyle.textContent = `
    @keyframes matrix-fall {
        0% { transform: translateY(-100vh); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(100vh); opacity: 0; }
    }
`;
document.head.appendChild(matrixStyle);

// Button hover sound simulation (visual feedback)
function buttonHoverEffect(button) {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(0, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (rect.width / 2 - size / 2) + 'px';
    ripple.style.top = (rect.height / 2 - size / 2) + 'px';
    
    button.style.position = 'relative';
    button.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ===== ADVANCED VISUAL EFFECTS SYSTEM =====

// 4. System Boot Sequence
function showBootSequence() {
    const bootDiv = document.createElement('div');
    bootDiv.className = 'boot-sequence';
    bootDiv.style.opacity = '1';
    bootDiv.style.pointerEvents = 'all';
    
    const messages = [
        'INITIALIZING COSMIC SYSTEM...',
        'LOADING QUANTUM PROTOCOLS...',
        'ESTABLISHING NEXUS CONNECTION...',
        'SYSTEM READY'
    ];
    
    document.body.appendChild(bootDiv);
    
    messages.forEach((message, index) => {
        setTimeout(() => {
            const textDiv = document.createElement('div');
            textDiv.className = 'boot-text';
            textDiv.textContent = message;
            textDiv.style.animationDelay = '0s';
            bootDiv.appendChild(textDiv);
            
            if (index === messages.length - 1) {
                setTimeout(() => {
                    bootDiv.style.opacity = '0';
                    setTimeout(() => {
                        document.body.removeChild(bootDiv);
                    }, 500);
                }, 1000);
            }
        }, index * 800);
    });
}

// 5. Circuit Board Pattern
function createCircuitBackground() {
    const circuit = document.createElement('div');
    circuit.className = 'circuit-background';
    document.body.appendChild(circuit);
    
    // Add random circuit lines
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const line = document.createElement('div');
            line.className = 'circuit-line';
            line.style.width = Math.random() > 0.5 ? '100px' : '2px';
            line.style.height = Math.random() > 0.5 ? '2px' : '100px';
            line.style.left = Math.random() * 100 + '%';
            line.style.top = Math.random() * 100 + '%';
            line.style.animationDelay = Math.random() * 3 + 's';
            circuit.appendChild(line);
        }, i * 200);
    }
}

// 6. Mouse Trail Particles (Optimized)
let mouseTrailEnabled = true;
let lastMouseTime = 0;
function createMouseTrail(e) {
    if (!mouseTrailEnabled) return;
    
    const now = Date.now();
    if (now - lastMouseTime < 50) return; // Throttle to every 50ms
    lastMouseTime = now;
    
    const particle = document.createElement('div');
    particle.className = 'mouse-particle';
    particle.style.left = e.clientX + 'px';
    particle.style.top = e.clientY + 'px';
    document.body.appendChild(particle);
    
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 1000);
}

// 8. Click Ripple Effect Enhanced
function createClickRipple(e) {
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = (e.clientX - 50) + 'px';
    ripple.style.top = (e.clientY - 50) + 'px';
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 800);
}

// 11. Digital Noise
function createDigitalNoise() {
    const noise = document.createElement('div');
    noise.className = 'digital-noise';
    document.body.appendChild(noise);
}

// 12. Floating Code Fragments (Optimized)
let codeFragmentCount = 0;
const maxCodeFragments = 5;

function createFloatingCode() {
    const codeSnippets = [
        'function reality() {',
        'if (cosmos.exists) {',
        'return nexus.access();',
        'void* universe = malloc();',
        'while(true) { dream(); }',
        'class CosmicGod extends Being',
        'let mana = transcend(plane);',
        'ERROR: Reality not found',
        'import { existence } from "void";',
        'console.log("Hello Cosmos");'
    ];
    
    setInterval(() => {
        if (Math.random() < 0.3 && codeFragmentCount < maxCodeFragments) {
            const fragment = document.createElement('div');
            fragment.className = 'code-fragment';
            fragment.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
            fragment.style.left = Math.random() * 100 + '%';
            document.body.appendChild(fragment);
            codeFragmentCount++;
            
            setTimeout(() => {
                if (fragment.parentNode) {
                    fragment.parentNode.removeChild(fragment);
                    codeFragmentCount--;
                }
            }, 15000);
        }
    }, 5000); // Increased interval to 5 seconds
}

// 13. Ambient System Sounds (Visual feedback since audio needs user interaction)
function createSoundVisualFeedback() {
    // Add visual feedback for "sounds"
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.classList.add('sound-button');
        
        button.addEventListener('mouseenter', () => {
            // Visual "sound" feedback
            button.style.boxShadow = '0 0 5px #00ffff';
            setTimeout(() => {
                button.style.boxShadow = '';
            }, 200);
        });
    });
}

// 14. UI Sound Effects (Visual representations)
function addUIEffects() {
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            // Visual click feedback
            e.target.style.transform = 'scale(0.95)';
            e.target.style.filter = 'brightness(1.5)';
            
            setTimeout(() => {
                e.target.style.transform = '';
                e.target.style.filter = '';
            }, 100);
        }
    });
}

// 17. Data Corruption Waves
function triggerCorruptionWave() {
    const wave = document.createElement('div');
    wave.className = 'corruption-wave';
    document.body.appendChild(wave);
    
    // Corrupt some text temporarily
    const textElements = document.querySelectorAll('.document-text, .section-title');
    textElements.forEach(element => {
        if (Math.random() < 0.3) {
            element.classList.add('text-corrupt');
            setTimeout(() => {
                element.classList.remove('text-corrupt');
            }, 300);
        }
    });
    
    setTimeout(() => {
        if (wave.parentNode) {
            wave.parentNode.removeChild(wave);
        }
    }, 3000);
}

// System Overload Effect (Bonus)
function triggerSystemOverload() {
    const overload = document.createElement('div');
    overload.className = 'system-overload';
    document.body.appendChild(overload);
    
    const overloadText = document.createElement('div');
    overloadText.className = 'overload-text';
    overloadText.textContent = 'SYSTEM OVERLOAD';
    document.body.appendChild(overloadText);
    
    setTimeout(() => {
        if (overload.parentNode) overload.parentNode.removeChild(overload);
        if (overloadText.parentNode) overloadText.parentNode.removeChild(overloadText);
    }, 2000);
}

// Create audio visualizer
function createAudioVisualizer() {
    const visualizer = document.createElement('div');
    visualizer.className = 'audio-visualizer';
    
    for (let i = 0; i < 8; i++) {
        const bar = document.createElement('div');
        bar.className = 'audio-bar';
        visualizer.appendChild(bar);
    }
    
    document.body.appendChild(visualizer);
    
    // Show visualizer only when audio is playing
    if (audioStarted) {
        visualizer.style.opacity = '0.3';
    } else {
        visualizer.style.opacity = '0';
    }
}

// Enhanced audio indicator
function createAudioIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'audio-indicator';
    indicator.innerHTML = '🔊 Click to enable ambient audio';
    
    indicator.onclick = () => {
        startAudio();
        indicator.style.opacity = '0';
        setTimeout(() => {
            if (indicator.parentNode) {
                document.body.removeChild(indicator);
            }
            // Show visualizer after audio starts
            setTimeout(createAudioVisualizer, 500);
        }, 300);
    };
    
    document.body.appendChild(indicator);
    
    // Auto-remove after 15 seconds
    setTimeout(() => {
        if (indicator.parentNode) {
            indicator.style.opacity = '0';
            setTimeout(() => {
                if (indicator.parentNode) {
                    document.body.removeChild(indicator);
                }
            }, 300);
        }
    }, 15000);
}

// Audio volume control
function createVolumeControl() {
    const volumeControl = document.createElement('div');
    volumeControl.innerHTML = `
        <div style="position: fixed; bottom: 60px; left: 20px; z-index: 1000; opacity: 0.5; transition: opacity 0.3s;">
            <div style="color: #00ffff; font-family: 'Courier Prime', monospace; font-size: 0.7rem; margin-bottom: 5px;">AUDIO</div>
            <input type="range" min="0" max="100" value="60" id="volumeSlider" style="
                width: 80px; 
                height: 3px; 
                background: #003333; 
                outline: none; 
                border-radius: 2px;
                -webkit-appearance: none;
            ">
        </div>
    `;
    
    document.body.appendChild(volumeControl);
    
    const slider = document.getElementById('volumeSlider');
    const container = volumeControl.firstElementChild;
    
    // Style the slider thumb
    const style = document.createElement('style');
    style.textContent = `
        #volumeSlider::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 10px;
            height: 10px;
            background: #00ffff;
            border-radius: 50%;
            cursor: pointer;
        }
        #volumeSlider::-moz-range-thumb {
            width: 10px;
            height: 10px;
            background: #00ffff;
            border-radius: 50%;
            cursor: pointer;
            border: none;
        }
    `;
    document.head.appendChild(style);
    
    // Volume control functionality
    slider.addEventListener('input', (e) => {
        const volume = e.target.value / 100;
        const audio = document.getElementById('ambientSound');
        if (audio) {
            audio.volume = volume;
        }
    });
    
    // Show/hide on hover
    container.addEventListener('mouseenter', () => {
        container.style.opacity = '0.8';
    });
    
    container.addEventListener('mouseleave', () => {
        container.style.opacity = '0.5';
    });
    
    // Hide initially, show after audio starts
    container.style.opacity = '0';
    if (audioStarted) {
        setTimeout(() => {
            container.style.opacity = '0.5';
        }, 2000);
    }
}

// Initialize all advanced effects
function initializeAdvancedEffects() {
    try {
        // Create background elements
        createCircuitBackground();
        createDigitalNoise();
        
        // Start floating code
        createFloatingCode();
        
        // Add mouse trail (throttled)
        document.addEventListener('mousemove', createMouseTrail);
        
        // Add click ripples
        document.addEventListener('click', createClickRipple);
        
        // Add UI effects
        createSoundVisualFeedback();
        addUIEffects();
        
        // Periodic corruption waves (reduced frequency)
        setInterval(() => {
            if (Math.random() < 0.05) {
                triggerCorruptionWave();
            }
        }, 45000);
        
        // Very rare system overload (reduced frequency)
        setInterval(() => {
            if (Math.random() < 0.01) {
                triggerSystemOverload();
            }
        }, 120000);
        
        // Show boot sequence on important pages
        if (window.location.pathname.includes('final-access') || 
            window.location.pathname.includes('index.html') || 
            window.location.pathname.endsWith('/')) {
            setTimeout(showBootSequence, 500);
        }
    } catch (error) {
        console.log('Advanced effects initialization failed:', error);
    }
}

// Enhanced button interactions
function enhanceButtons() {
    const buttons = document.querySelectorAll('.cosmic-button, .corner-button, .info-button, .nav-button, .back-button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            buttonHoverEffect(button);
            if (Math.random() < 0.3) {
                triggerRandomGlitch();
            }
        });
        
        button.addEventListener('click', () => {
            screenFlicker();
            if (Math.random() < 0.2) {
                corruptText();
            }
        });
    });
}

// Periodic chaos effects
function startChaosEffects() {
    // Random glitches
    setInterval(() => {
        if (Math.random() < 0.3) {
            triggerRandomGlitch();
        }
    }, 2000);
    
    // Screen flickers
    setInterval(() => {
        if (Math.random() < 0.1) {
            screenFlicker();
        }
    }, 3000);
    
    // Text corruption
    setInterval(() => {
        if (Math.random() < 0.15) {
            corruptText();
        }
    }, 5000);
}

// Button repositioning completely disabled

// Initialize enhanced effects
document.addEventListener('DOMContentLoaded', () => {
    enhanceButtons();
    startChaosEffects();
    
    // Start permanent matrix rain
    createPermanentMatrixRain();
    
    // Initialize advanced effects
    initializeAdvancedEffects();
});

// Page transition effects
window.addEventListener('beforeunload', () => {
    document.body.style.animation = 'fadeOut 0.3s ease-out';
});

const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        to { opacity: 0; filter: blur(5px); }
    }
`;
document.head.appendChild(fadeOutStyle);