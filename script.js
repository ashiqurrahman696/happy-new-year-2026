const loadingScreen = document.getElementById('loadingScreen');
const celebrationScreen = document.getElementById('celebrationScreen');
const countdownText = document.getElementById('countdownText');
const fireworksContainer = document.getElementById('fireworksContainer');
const balloonsContainer = document.getElementById('balloonsContainer');
const soundToggle = document.getElementById('soundToggle');

let soundEnabled = true;
let fireworksInterval = null;
let balloonsInterval = null;

// Countdown Logic
function startCountdown() {
    let count = 10;
    countdownText.textContent = count;

    const countdownInterval = setInterval(() => {
        count--;
        if (count >= 0) {
            countdownText.textContent = count;
            playSound();
        } else {
            clearInterval(countdownInterval);
            transitionToCelebration();
        }
    }, 1000);
}

// Transition to Celebration
function transitionToCelebration() {
    loadingScreen.classList.add('hidden');
    celebrationScreen.classList.remove('hidden');
    
    setTimeout(() => {
        startFireworks();
        createBalloons();
        playSound();
    }, 100);
}

// Enhanced Fireworks Animation with warm colors (now infinite)
function startFireworks() {
    if (fireworksInterval) return; // already running
    createFirework(); // initial burst
    fireworksInterval = setInterval(() => {
        createFirework();
    }, 250);
    // no timeout to clear — runs indefinitely
}

function createFirework() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.6);

    const firework = document.createElement('div');
    firework.className = 'firework';
    firework.style.left = x + 'px';
    firework.style.top = y + 'px';

    const particleCount = 80;
    const warmColors = ['#FFD700', '#FFA500', '#FF6347', '#FFB347', '#FFE135', '#FF4500', '#FFED4E', '#DAA520'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 6 + 3;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.backgroundColor = warmColors[Math.floor(Math.random() * warmColors.length)];
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = Math.random() * 10 + 5;
        const tx = Math.cos(angle) * velocity * 120;
        const ty = Math.sin(angle) * velocity * 120;

        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        particle.style.animation = `explode ${Math.random() * 1.2 + 0.8}s ease-out forwards`;
        particle.style.boxShadow = `0 0 ${size * 2}px ${warmColors[Math.floor(Math.random() * warmColors.length)]}`;
        
        firework.appendChild(particle);
    }

    fireworksContainer.appendChild(firework);

    setTimeout(() => firework.remove(), 2000);
}

// Enhanced Balloons Creation (now infinite spawner)
function createBalloons() {
    if (balloonsInterval) return; // already running

    const colors = ['#FF1744', '#F50057', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#2196F3', '#03A9F4'];

    // spawn a small batch immediately
    const spawnBatch = () => {
        const batchCount = Math.floor(Math.random() * 3) + 1; // 1-3 balloons
        for (let i = 0; i < batchCount; i++) {
            setTimeout(() => {
                const balloon = document.createElement('div');
                balloon.className = 'balloon';

                const color = colors[Math.floor(Math.random() * colors.length)];
                const size = Math.random() * 40 + 50;
                const startX = Math.random() * (window.innerWidth - size);
                const delay = Math.random() * 2;
                const duration = Math.random() * 4 + 6;

                balloon.style.width = size + 'px';
                balloon.style.height = size + 'px';
                balloon.style.backgroundColor = color;
                balloon.style.left = startX + 'px';
                balloon.style.bottom = '-100px';
                balloon.style.animation = `float-up ${duration}s ease-in forwards`;
                balloon.style.animationDelay = delay + 's';
                balloon.style.boxShadow = `0 0 25px ${color}`;

                balloonsContainer.appendChild(balloon);

                setTimeout(() => balloon.remove(), (duration + delay) * 1000 + 500);
            }, i * 120);
        }
    };

    spawnBatch();
    balloonsInterval = setInterval(spawnBatch, 800); // spawn batches indefinitely
}

// Sound Effects
function playSound() {
    if (!soundEnabled) return;
    
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        // Audio context not available
    }
}

// Sound Toggle
soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.classList.toggle('muted');
    soundToggle.textContent = soundEnabled ? '🔊' : '🔇';
});

// Start the application
window.addEventListener('load', startCountdown);
