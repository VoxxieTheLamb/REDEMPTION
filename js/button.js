const spin = document.getElementById('spin');
const text = document.getElementById('alter');
spin.addEventListener('click', () => {
    spin.classList.add('spin');
    text.innerText = 'Reimagined...';
}, { once: true });
