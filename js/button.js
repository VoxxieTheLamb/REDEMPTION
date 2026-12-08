const spin = document.getElementById('spin');

spin.addEventListener('click', () => {
    spin.classList.add('spin');
}, { once: true });
