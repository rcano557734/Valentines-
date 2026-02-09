// --- 1. Envelope Opening Logic ---
function openEnvelope() {
    const envelopeContainer = document.querySelector('.envelope-container');
    const mainContent = document.getElementById('main-content');
    
    envelopeContainer.classList.add('open');
    document.querySelector('.click-hint').style.display = 'none';

    setTimeout(() => {
        document.getElementById('envelope-section').style.display = 'none';
        mainContent.classList.add('show-content');
        initScrollObserver();
    }, 1500);
}

// --- 2. Typing Effect for Letter ---
const message = "I know it took too long to make this but I put my effort in making this for you because you deserve more than this. I hope that in this year we will grow more than ever than last year, with more love, joy, and laughter. You being in my life makes me so delighted to be with you. Will you make me the happiest person and be my Valentine?";
const speed = 50; 
let i = 0;

function typeWriter() {
    if (i < message.length) {
        document.getElementById("typewriter-text").innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    } else {
        const style = document.createElement('style');
        style.innerHTML = '.letter-text::after { display: none; }';
        document.head.appendChild(style);
    }
}

// --- 3. Scroll Reveal Animation ---
function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if(entry.target.querySelector('#typewriter-text') && i === 0) {
                    typeWriter();
                }
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
}


// --- 4. Interactive Mouse Trail ---
document.addEventListener('mousemove', function(e) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const shapes = ['❤️', '✨', '💖', '🌸'];
    particle.innerText = shapes[Math.floor(Math.random() * shapes.length)];
    
    particle.style.left = e.clientX + 'px';
    particle.style.top = e.clientY + 'px';
    
    particle.style.fontSize = Math.random() * 20 + 10 + 'px';
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 1000);
});

// --- 5. "NO" BUTTON MOVING LOGIC (Run Away!) ---
function moveNoButton() {
    const btn = document.getElementById('noBtn');
    
    // Make sure it can float anywhere on screen
    btn.style.position = 'fixed'; 
    
    // Calculate random position within the visible window
    const maxWidth = window.innerWidth - btn.offsetWidth;
    const maxHeight = window.innerHeight - btn.offsetHeight;

    const randomX = Math.floor(Math.random() * maxWidth);
    const randomY = Math.floor(Math.random() * maxHeight);
    
    // Apply new position
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
}

// --- 6. Accept Love Logic ---
function acceptLove() {
    const questionBox = document.getElementById('question-box');
    questionBox.innerHTML = '<h1 class="cursive-title">Yay! She said YES! ❤️</h1><img src="https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif" style="width:200px; border-radius:15px; margin-top:20px;">';
    
    document.getElementById('post-yes-content').classList.remove('hidden');
    
    setTimeout(() => {
        document.getElementById('post-yes-content').scrollIntoView({behavior: 'smooth'});
    }, 100);
    
    fireConfetti();
}

// --- 7. Music Player ---
let isPlaying = false;
function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    const btn = document.getElementById('musicBtn');
    
    if (isPlaying) {
        audio.pause();
        btn.innerHTML = '<i class="fas fa-music"></i> Play Song';
    } else {
        audio.play();
        btn.innerHTML = '<i class="fas fa-pause"></i> Pause';
    }
    isPlaying = !isPlaying;
}

// --- 8. Confetti ---
function fireConfetti() {
    const colors = ['#ff4081', '#ffd700', '#ffffff'];
    for(let k=0; k<150; k++) {
        const c = document.createElement('div');
        c.style.position = 'fixed';
        c.style.width = Math.random() * 10 + 5 + 'px';
        c.style.height = Math.random() * 10 + 5 + 'px';
        c.style.background = colors[Math.floor(Math.random()*colors.length)];
        c.style.left = '50%'; 
        c.style.top = '50%';
        c.style.borderRadius = '50%';
        c.style.pointerEvents = 'none';
        c.style.transition = 'all 1.5s ease';
        c.style.zIndex = '9999';
        document.body.appendChild(c);
        
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 500 + 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        setTimeout(() => {
            c.style.transform = `translate(${tx}px, ${ty}px)`;
            c.style.opacity = 0;
        }, 50);
        
        setTimeout(()=>c.remove(), 1500);
    }
}

// --- 9. Background Hearts ---
setInterval(() => {
    const heart = document.createElement('div');
    heart.innerHTML = '❤';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-50px';
    heart.style.color = 'rgba(255,255,255,0.2)';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.transition = 'bottom 10s linear, opacity 10s';
    heart.style.zIndex = '-1';
    heart.style.pointerEvents = 'none';
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.style.bottom = '110vh';
        heart.style.opacity = '0';
    }, 100);
    setTimeout(() => heart.remove(), 10000);
}, 500);