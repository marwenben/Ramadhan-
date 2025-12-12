/* ============================================
   🎆 FEUX D'ARTIFICE AUTOMATIQUES - VERSION QUI MARCHE
   Basé sur test-ultra-simple.html qui fonctionne !
   S'affiche automatiquement au chargement de la page
   ============================================ */

console.log('🚀 fireworks-ramadan.js chargé !');

// Date du Ramadan 1446
const ramadanDate = new Date('2025-02-28');

function getDaysUntilRamadan() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    ramadanDate.setHours(0, 0, 0, 0);
    
    const diff = ramadanDate - today;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    
    console.log('📅 Jours restants jusqu\'au Ramadan:', days);
    return days;
}

function showFireworks() {
    console.log('✅ Fonction showFireworks() appelée !');
    
    const daysLeft = getDaysUntilRamadan();
    
    // Créer le modal
    const modal = document.createElement('div');
    modal.id = 'fireworks-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #0a1628 0%, #1a2642 50%, #0a1628 100%);
        z-index: 10000;
        display: flex;
        justify-content: center;
        align-items: center;
        animation: fadeIn 0.5s ease-in;
    `;
    
    // Canvas pour les feux d'artifice
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    `;
    
    // Message bilingue (ARABE + FRANÇAIS)
    const message = document.createElement('div');
    message.style.cssText = `
        position: relative;
        z-index: 10001;
        text-align: center;
        color: white;
        padding: 50px;
        background: rgba(0, 0, 0, 0.7);
        border-radius: 25px;
        max-width: 90%;
        animation: slideDown 0.8s ease-out;
    `;
    
    // Différents messages selon les jours restants
    let messageHTML = '';
    
    if (daysLeft < 0) {
        // Ramadan en cours ou passé
        messageHTML = `
            <div style="font-size: 4em; margin-bottom: 25px;">🕌</div>
            <h1 style="font-size: 2.8em; margin: 15px 0; font-family: 'Amiri', serif; text-shadow: 0 0 25px rgba(255, 215, 0, 0.9); direction: rtl;">
                رَمَضَان مُبَارَك
            </h1>
            <h2 style="font-size: 2.2em; margin: 15px 0; text-shadow: 0 0 20px rgba(255, 215, 0, 0.7); color: #FFD700;">
                Ramadan Moubarak !
            </h2>
            <p style="font-size: 1.4em; margin: 25px 0 0 0; opacity: 0.95; line-height: 1.8;">
                Le mois béni du Ramadan est arrivé ! 🤲<br>
                <span style="font-family: 'Amiri', serif; font-size: 1.1em; direction: rtl; display: inline-block; margin-top: 10px;">
                    شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ
                </span>
            </p>
        `;
    } else if (daysLeft === 0) {
        // Aujourd'hui
        messageHTML = `
            <div style="font-size: 4em; margin-bottom: 25px;">🌙✨</div>
            <h1 style="font-size: 2.8em; margin: 15px 0; font-family: 'Amiri', serif; text-shadow: 0 0 25px rgba(255, 215, 0, 0.9); direction: rtl;">
                اليَوْم رَمَضَان !
            </h1>
            <h2 style="font-size: 2.2em; margin: 15px 0; text-shadow: 0 0 20px rgba(255, 215, 0, 0.7); color: #FFD700;">
                Aujourd'hui c'est Ramadan !
            </h2>
            <p style="font-size: 1.4em; margin: 25px 0 0 0; opacity: 0.95; line-height: 1.8;">
                Le mois béni commence aujourd'hui ! 🤲<br>
                <span style="font-family: 'Amiri', serif; font-size: 1.1em; direction: rtl; display: inline-block; margin-top: 10px;">
                    رَمَضَان كَرِيم
                </span>
            </p>
        `;
    } else if (daysLeft === 1) {
        // Demain
        messageHTML = `
            <div style="font-size: 4em; margin-bottom: 25px;">🌙✨</div>
            <h1 style="font-size: 2.8em; margin: 15px 0; font-family: 'Amiri', serif; text-shadow: 0 0 25px rgba(255, 215, 0, 0.9); direction: rtl;">
                غَدًا رَمَضَان !
            </h1>
            <h2 style="font-size: 2.2em; margin: 15px 0; text-shadow: 0 0 20px rgba(255, 215, 0, 0.7); color: #FFD700;">
                Demain c'est Ramadan !
            </h2>
            <p style="font-size: 1.4em; margin: 25px 0 0 0; opacity: 0.95; line-height: 1.8;">
                Préparez vos cœurs pour le mois béni 🤲<br>
                <span style="font-family: 'Amiri', serif; font-size: 1.1em; direction: rtl; display: inline-block; margin-top: 10px;">
                    اسْتَعِدُّوا لِشَهْرِ الصِّيَام
                </span>
            </p>
        `;
    } else if (daysLeft <= 7) {
        // Moins d'une semaine
        messageHTML = `
            <div style="font-size: 4em; margin-bottom: 25px;">🌙✨</div>
            <h2 style="font-size: 2em; margin: 15px 0; text-shadow: 0 0 20px rgba(255, 215, 0, 0.7);">
                Ramadan arrive dans
            </h2>
            <h1 style="font-size: 3.5em; margin: 10px 0; color: #FFD700; text-shadow: 0 0 30px rgba(255, 215, 0, 0.9); font-weight: bold;">
                ${daysLeft} jours !
            </h1>
            <p style="font-size: 1.8em; margin: 20px 0; font-family: 'Amiri', serif; direction: rtl; text-shadow: 0 0 15px rgba(255, 215, 0, 0.6);">
                رَمَضَان يَأْتِي فِي ${daysLeft} يَوْمًا !
            </p>
            <p style="font-size: 1.2em; margin: 20px 0 0 0; opacity: 0.9;">
                Le mois béni arrive bientôt ! 🤲
            </p>
        `;
    } else {
        // Plus d'une semaine
        messageHTML = `
            <div style="font-size: 4em; margin-bottom: 25px;">🌙</div>
            <h2 style="font-size: 2em; margin: 15px 0; text-shadow: 0 0 20px rgba(255, 215, 0, 0.7);">
                Ramadan arrive dans
            </h2>
            <h1 style="font-size: 3.5em; margin: 10px 0; color: #FFD700; text-shadow: 0 0 30px rgba(255, 215, 0, 0.9); font-weight: bold;">
                ${daysLeft} jours
            </h1>
            <p style="font-size: 1.8em; margin: 20px 0; font-family: 'Amiri', serif; direction: rtl; text-shadow: 0 0 15px rgba(255, 215, 0, 0.6);">
                رَمَضَان يَأْتِي فِي ${daysLeft} يَوْمًا
            </p>
            <p style="font-size: 1.2em; margin: 20px 0 0 0; opacity: 0.9;">
                28 février 2025 • ٢٨ فبراير ٢٠٢٥
            </p>
        `;
    }
    
    message.innerHTML = messageHTML + `
        <button onclick="closeFireworks()" style="
            margin-top: 35px;
            padding: 18px 50px;
            font-size: 1.3em;
            font-weight: bold;
            background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
            color: #000;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            box-shadow: 0 5px 20px rgba(255, 215, 0, 0.5);
            transition: all 0.3s ease;
        ">✕ Fermer</button>
    `;
    
    modal.appendChild(canvas);
    modal.appendChild(message);
    document.body.appendChild(modal);
    
    console.log('✅ Modal ajouté au DOM !');
    
    // Animation feux d'artifice
    startFireworks(canvas);
    
    // Fonction pour fermer
    window.closeFireworks = function() {
        console.log('🔴 Fermeture des feux d\'artifice');
        modal.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => {
            if (document.body.contains(modal)) {
                document.body.removeChild(modal);
            }
        }, 500);
    };
    
    // Auto-fermer après 10 secondes
    setTimeout(() => {
        if (document.body.contains(modal)) {
            console.log('⏰ Auto-fermeture après 10 secondes');
            window.closeFireworks();
        }
    }, 10000);
}

function startFireworks(canvas) {
    console.log('🎆 Animation feux d\'artifice démarrée !');
    
    const ctx = canvas.getContext('2d');
    const particles = [];
    
    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.vx = (Math.random() - 0.5) * 8;
            this.vy = (Math.random() - 0.5) * 8;
            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.015;
            this.size = Math.random() * 3 + 2;
        }
        
        update() {
            this.vy += 0.1;
            this.x += this.vx;
            this.y += this.vy;
            this.alpha -= this.decay;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
    
    function createFirework() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.6 + 50;
        const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#F39C12', '#E74C3C'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const count = 60 + Math.random() * 60;
        
        for (let i = 0; i < count; i++) {
            particles.push(new Particle(x, y, color));
        }
    }
    
    function animate() {
        ctx.fillStyle = 'rgba(10, 22, 40, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, i) => {
            p.update();
            p.draw();
            
            if (p.alpha <= 0) {
                particles.splice(i, 1);
            }
        });
        
        if (Math.random() < 0.06) {
            createFirework();
        }
        
        if (document.body.querySelector('#fireworks-modal')) {
            requestAnimationFrame(animate);
        }
    }
    
    // Lancer 5 feux au début
    for (let i = 0; i < 5; i++) {
        setTimeout(createFirework, i * 200);
    }
    
    animate();
    console.log('✅ Animation lancée !');
}

// Ajouter les animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes slideDown {
        from {
            transform: translateY(-50px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ⭐ LANCEMENT AUTOMATIQUE - VERSION QUI MARCHE ⭐
console.log('⏳ Lancement des feux d\'artifice dans 1 seconde...');

// Attendre 1 seconde puis lancer automatiquement
setTimeout(function() {
    console.log('🚀 LANCEMENT AUTOMATIQUE !');
    showFireworks();
}, 1000);

console.log('✅ Module feux d\'artifice chargé - Lancement dans 1 seconde !');
