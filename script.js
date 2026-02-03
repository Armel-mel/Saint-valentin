// Navigation entre les pages
function goToPage(pageNum) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(`page${pageNum}`);
    if (targetPage) {
        targetPage.classList.add('active');
        // Scroll vers le haut
        window.scrollTo(0, 0);
    }
    
    // Reset du bouton "Non" et compteur si on revient à la page 2
    if (pageNum === 2) {
        escapeClickCount = 0;
        const noBtn2 = document.getElementById('noBtn2');
        if (noBtn2) {
            noBtn2.style.position = 'relative';
            noBtn2.style.left = 'auto';
            noBtn2.style.top = 'auto';
            noBtn2.style.zIndex = 'auto';
        }
    } else if (pageNum !== 3) {
        const noBtn2 = document.getElementById('noBtn2');
        if (noBtn2) {
            noBtn2.style.position = 'relative';
            noBtn2.style.left = 'auto';
            noBtn2.style.top = 'auto';
            noBtn2.style.zIndex = 'auto';
        }
    }
}

// Compteur de clics sur le bouton "Non" à la page 2
let escapeClickCount = 0;

// Bouton "Non" qui s'échappe à la page 2
function escapeNo2() {
    const btn = document.getElementById('noBtn2');
    if (!btn) return;
    
    // Incrémenter le compteur
    escapeClickCount++;
    
    // Vérifier si on a atteint 3 clics
    if (escapeClickCount >= 3) {
        setTimeout(() => {
            goToPage(3);
        }, 300);
        return;
    }
    
    // Obtenir les dimensions du bouton
    const btnWidth = btn.offsetWidth || 100;
    const btnHeight = btn.offsetHeight || 50;
    const margin = 20; // Padding pour éviter les bords
    
    // Définir les limites de l'écran
    const maxX = Math.max(0, window.innerWidth - btnWidth - margin);
    const maxY = Math.max(0, window.innerHeight - btnHeight - margin);
    const minX = margin;
    const minY = margin;
    
    // Générer position aléatoire dans les limites
    const randomX = Math.random() * (maxX - minX) + minX;
    const randomY = Math.random() * (maxY - minY) + minY;
    
    btn.style.position = 'fixed';
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
    btn.style.transition = 'all 0.25s ease-out';
    btn.style.zIndex = '1000';
}

// Gestion du hover du bouton "Non" sur desktop
document.addEventListener('DOMContentLoaded', function() {
    const noBtn2 = document.getElementById('noBtn2');
    if (noBtn2) {
        // Desktop: souris
        noBtn2.addEventListener('mouseover', function() {
            escapeNo2();
        });
        
        // Mobile: toucher
        noBtn2.addEventListener('touchstart', function(e) {
            e.preventDefault();
            escapeNo2();
        });
    }
});

// Page finale avec confettis SPECTACULAIRES
function finalYes() {
    goToPage(4);
    // Créer l'explosion de confettis
    playConfettiAnimation();
}

// Fonction pour jouer l'animation complète des confettis
function playConfettiAnimation() {
    createConfetti();
    setTimeout(() => createConfetti(), 250);
    setTimeout(() => createConfetti(), 500);
    setTimeout(() => createConfetti(), 750);
}

// Créer des confettis avec effets EPIQUES
function createConfetti() {
    const confettiCount = 80;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        
        const size = Math.random() * 10 + 5;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-20px';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        
        // Formes variées
        const shapes = ['circle', 'square', 'star'];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        
        // Couleurs festives
        const colors = ['#ff6b9d', '#ff8fab', '#ffa8c5', '#ffb3d9', '#FFD700', '#ff1493', '#ff69b4', '#fff'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.backgroundColor = color;
        
        if (shape === 'circle') {
            confetti.style.borderRadius = '50%';
        } else if (shape === 'star') {
            confetti.style.backgroundColor = 'transparent';
            confetti.innerHTML = '⭐';
            confetti.style.fontSize = size + 'px';
            confetti.style.width = 'auto';
            confetti.style.height = 'auto';
        }
        
        document.body.appendChild(confetti);
        
        // Animation complexe
        let top = -20;
        let left = parseFloat(confetti.style.left);
        let opacity = 1;
        let rotation = Math.random() * 360;
        let vx = (Math.random() - 0.5) * 10;
        let vy = Math.random() * 6 + 2;
        
        const interval = setInterval(() => {
            top += vy;
            left += vx;
            vx *= 0.98; // friction
            opacity -= 0.007;
            rotation += Math.random() * 25;
            
            confetti.style.top = top + 'px';
            confetti.style.left = left + '%';
            confetti.style.opacity = opacity;
            confetti.style.transform = `rotate(${rotation}deg)`;
            
            if (top > window.innerHeight + 50 || opacity <= 0) {
                clearInterval(interval);
                confetti.remove();
            }
        }, 12);
    }
}
