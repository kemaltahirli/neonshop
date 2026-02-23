
// --- CONFETTI ANIMATION ---
function startConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        // Launch a few confetti from the left edge
        createConfettiPiece(0, 0.5);
        // and a few from the right edge
        createConfettiPiece(1, 0.5);

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

function createConfettiPiece(x, y) {
    const count = 5;
    const colors = ['#ff2e63', '#00e5ff', '#2ecc71', '#ffc107', '#ffffff'];

    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.style.position = 'fixed';
        piece.style.top = (y * window.innerHeight) + 'px'; // Start from middle height approx
        // Adjust x to be left (0) or right (window.innerWidth)
        piece.style.left = (x * window.innerWidth) + 'px';

        piece.style.width = Math.random() * 10 + 5 + 'px';
        piece.style.height = Math.random() * 5 + 5 + 'px';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.zIndex = '10002'; // Above modal
        piece.style.pointerEvents = 'none';

        // Random velocity
        const angle = (x === 0 ? -45 : -135) + (Math.random() * 90 - 45); // Shoot inwards/upwards
        const velocity = Math.random() * 15 + 10;
        const rad = angle * Math.PI / 180;
        const vx = Math.cos(rad) * velocity; // x direction depends on side?
        // Actually simplified: Just shoot up and fall

        // Better simple approach: CSS animation
        piece.className = 'confetti-piece';
        // But inline styles for movement is better for particles without library
    }

    // SIMPLE CONFETTI:
    // Create random div, animate fall
    const conf = document.createElement('div');
    conf.style.position = 'fixed';
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.top = '-10px';
    conf.style.width = Math.random() * 10 + 'px';
    conf.style.height = Math.random() * 10 + 'px';
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    conf.style.transform = `rotate(${Math.random() * 360}deg)`;
    conf.style.zIndex = '10005';
    conf.style.pointerEvents = 'none';

    document.body.appendChild(conf);

    const anim = conf.animate([
        { transform: `translate(0, 0) rotate(0)`, opacity: 1 },
        { transform: `translate(${Math.random() * 100 - 50}px, 100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
        duration: Math.random() * 2000 + 1000,
        easing: 'linear'
    });

    anim.onfinish = () => conf.remove();
}
