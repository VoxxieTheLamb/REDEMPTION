let starRafId = null;
let twinkleLayer = null;

function generateStarLayer(starCount, tileSize, minRadius, maxRadius) {
    const offscreen = document.createElement('canvas');
    offscreen.width = tileSize;
    offscreen.height = tileSize;
    const ctx = offscreen.getContext('2d');

    const starColors = [
        '255, 255, 255',
        '200, 240, 255',
        '220, 200, 255'
    ];

    for (let i = 0; i < starCount; i++) {
        const x = Math.random() * tileSize;
        const y = Math.random() * tileSize;
        const radius = Math.random() * (maxRadius - minRadius) + minRadius;
        const opacity = Math.random() * 0.8 + 0.2;
        const color = starColors[Math.floor(Math.random() * starColors.length)];

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${opacity})`;
        ctx.fill();
    }

    return offscreen.toDataURL();
}

function destroyStarryBg() {
    if (starRafId !== null) {
        cancelAnimationFrame(starRafId);
        starRafId = null;
    }
    if (twinkleLayer) {
        twinkleLayer.remove();
        twinkleLayer = null;
    }
    document.body.style.backgroundImage = 'none';
}

function initStarryBg() {
    destroyStarryBg();

    const farStars = generateStarLayer(400, 600, 0.3, 0.9);
    const nearStars = generateStarLayer(200, 500, 1.0, 1.8);

    twinkleLayer = document.createElement('div');
    Object.assign(twinkleLayer.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: '-1',
        backgroundImage: `url(${nearStars})`,
        backgroundRepeat: 'repeat'
    });

    document.body.prepend(twinkleLayer);
    document.body.style.backgroundImage = `url(${farStars})`;
    document.body.style.backgroundRepeat = 'repeat';
    document.body.style.backgroundAttachment = 'fixed';

    function updateStars(timestamp) {
        if (typeof ldm !== 'undefined' && ldm) {
            destroyStarryBg();
            return;
        }

        const pulse = 0.675 + 0.325 * Math.cos((timestamp / 3500) * Math.PI * 2);
        twinkleLayer.style.opacity = pulse;

        const scrollY = window.scrollY;
        document.body.style.backgroundPosition = `0px ${-scrollY * 0.45}px`;
        twinkleLayer.style.backgroundPosition = `0px ${-scrollY * 0.9}px`;

        starRafId = requestAnimationFrame(updateStars);
    }

    starRafId = requestAnimationFrame(updateStars);
}

if (typeof ldm === 'undefined' || !ldm) {
    initStarryBg();
}
