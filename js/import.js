(function () {
    const scripts = [
        'js/effects/scroll.js',
        'js/effects/slide.js',
        'js/effects/stars.js',
        'js/effects/swap.js',
        'js/effects/plasma.js',

        'js/simulations/SoMSim.js',

        'js/button.js',
        'js/lowdetail.js'
    ];
    const target = document.head || document.documentElement;
    scripts.forEach((src) => {
        const s = document.createElement('script');
        s.onerror = () => {
            console.warn(`Failed to load: ${src}`);
        };
        s.src = src;
        s.async = false;
        target.appendChild(s);
    });
})();
