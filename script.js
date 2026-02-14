// Particle effect on click
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 4 + 2;
        this.speedX = (Math.random() - 0.5) * 8;
        this.speedY = Math.random() * -8 - 3;
        this.opacity = 1;
        this.decay = Math.random() * 0.02 + 0.015;
        this.color = ['#ff6b6b', '#ff69b4', '#ffb3d9'][Math.floor(Math.random() * 3)];
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += 0.2; // gravity
        this.opacity -= this.decay;
    }
    
    draw(ctx) {
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createExplosion() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 40; i++) {
        particles.push(new Particle(centerX, centerY));
    }
}

function createMagic() {
    createExplosion();
    spawnFlowers();
    document.body.style.background = '#ffc0cb';
}

function spawnFlowers() {
    const container = document.querySelector('.flowers-container');
    const flowerCount = 8;
    
    for (let i = 0; i < flowerCount; i++) {
        const flower = document.createElement('div');
        flower.classList.add('magic-flower');
        flower.style.left = Math.random() * 80 + 10 + '%';
        flower.style.top = Math.random() * 40 + 20 + '%';
        flower.style.animationDelay = (i * 0.1) + 's';
        
        flower.innerHTML = `
            <div class="petal petal-1"></div>
            <div class="petal petal-2"></div>
            <div class="petal petal-3"></div>
            <div class="petal petal-4"></div>
            <div class="petal petal-5"></div>
            <div class="petal petal-6"></div>
            <div class="flower-center"><span class="flower-text">Noch</span></div>
        `;
        
        container.appendChild(flower);
        setTimeout(() => flower.remove(), 3000);
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw(ctx);
        
        if (particles[i].opacity <= 0) {
            particles.splice(i, 1);
        }
    }
    
    requestAnimationFrame(animate);
}

resizeCanvas();fno
window.addEventListener('resize', resizeCanvas);
animate();

// Floating hearts generator
function spawnFloatingHeart() {
    const container = document.querySelector('.floating-hearts');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    heart.innerHTML = '❤️';
    container.appendChild(heart);
    
    setTimeout(() => heart.remove(), 6000);
}

setInterval(spawnFloatingHeart, 400);

// Initial floating hearts
for (let i = 0; i < 3; i++) {
    setTimeout(spawnFloatingHeart, i * 200);
}