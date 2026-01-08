// Global audio control
let audioStarted = false;

function startAudio() {
    if (!audioStarted) {
        const audio = document.getElementById('ambientSound');
        if (audio) {
            audio.play().catch(e => console.log('Audio autoplay prevented'));
            audioStarted = true;
        }
    }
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

// Sudden repositioning for random buttons (cosmology section)
function repositionRandomButtons() {
    const buttons = document.querySelectorAll('.random-button');
    buttons.forEach(button => {
        const x = Math.random() * (window.innerWidth - 200);
        const y = Math.random() * (window.innerHeight - 100);
        // Sudden position change - no animation
        button.style.left = x + 'px';
        button.style.top = y + 'px';
    });
}

// Auto-rearrange buttons periodically
function startButtonRearrangement() {
    if (document.getElementById('individualsGrid')) {
        setInterval(rearrangeIndividualsButtons, 4000);
    }
    if (document.querySelector('.random-button')) {
        setInterval(repositionRandomButtons, 5000);
    }
}

// System rearrangement for INDIVIDUALS section
function rearrangeIndividualsButtons() {
    const buttons = document.querySelectorAll('#individualsGrid .info-button');
    const container = document.getElementById('individualsGrid');
    
    if (!container) return;
    
    // Convert to array and shuffle
    const buttonArray = Array.from(buttons);
    
    // Fisher-Yates shuffle
    for (let i = buttonArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [buttonArray[i], buttonArray[j]] = [buttonArray[j], buttonArray[i]];
    }
    
    // Clear container and re-append in new order (sudden repositioning)
    container.innerHTML = '';
    buttonArray.forEach(button => {
        container.appendChild(button);
    });
}

// Enhanced exit system function
function performExit() {
    setTimeout(() => {
        forceExit();
    }, 3000);
}

// Initialize functions when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Position random buttons initially
    if (document.querySelector('.random-button')) {
        repositionRandomButtons();
    }
    
    // Start button rearrangement systems
    startButtonRearrangement();
    
    // Add glitch effect
    addGlitchEffect();
});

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

// Enhanced random button repositioning with glitch
function repositionRandomButtonsEnhanced() {
    const buttons = document.querySelectorAll('.random-button');
    buttons.forEach((button, index) => {
        // Add glitch before moving
        button.style.filter = 'hue-rotate(180deg) contrast(1.5)';
        
        setTimeout(() => {
            const x = Math.random() * (window.innerWidth - 200);
            const y = Math.random() * (window.innerHeight - 100);
            button.style.left = x + 'px';
            button.style.top = y + 'px';
            button.style.filter = '';
        }, index * 50);
    });
}

// Override original function
repositionRandomButtons = repositionRandomButtonsEnhanced;

// Initialize enhanced effects
document.addEventListener('DOMContentLoaded', () => {
    enhanceButtons();
    startChaosEffects();
    
    // Start permanent matrix rain
    createPermanentMatrixRain();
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