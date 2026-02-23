const fs = require('fs');
try {
    let content = fs.readFileSync('script.js', 'utf8');
    const anchor = 'initConstellation();';
    const anchorIndex = content.lastIndexOf(anchor);

    if (anchorIndex !== -1) {
        // Find the closing "});" after this anchor
        const closingIndex = content.indexOf('});', anchorIndex);
        if (closingIndex !== -1) {
            const cleanContent = content.substring(0, closingIndex + 3);
            const confettiCode = `
// --- CONFETTI ANIMATION ---
function startConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        createConfettiPiece(0, 0.5);
        createConfettiPiece(1, 0.5);

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

function createConfettiPiece(x, y) {
    const count = 5;
    const colors = ['#ff2e63', '#00e5ff', '#2ecc71', '#ffc107', '#ffffff'];
    
    // SIMPLE PARTICLE
    const conf = document.createElement('div');
    conf.style.position = 'fixed';
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.top = '-10px';
    conf.style.width = Math.random() * 10 + 'px';
    conf.style.height = Math.random() * 10 + 'px';
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    conf.style.transform = \`rotate(\${Math.random() * 360}deg)\`;
    conf.style.zIndex = '10005';
    conf.style.pointerEvents = 'none';
    
    document.body.appendChild(conf);

    const anim = conf.animate([
        { transform: 'translate(0, 0) rotate(0)', opacity: 1 },
        { transform: \`translate(\${Math.random()*100 - 50}px, 100vh) rotate(\${Math.random()*720}deg)\`, opacity: 0 }
    ], {
        duration: Math.random() * 2000 + 1000,
        easing: 'linear'
    });

    anim.onfinish = () => conf.remove();
}
`;
            fs.writeFileSync('script.js', cleanContent + confettiCode);
            console.log("Fixed script.js successfully.");
        } else {
            console.log("Could not find closing brackets.");
        }
    } else {
        console.log("Could not find anchor.");
    }
} catch (e) {
    console.error(e);
}
