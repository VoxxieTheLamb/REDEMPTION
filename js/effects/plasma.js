const gasBth = document.getElementById('spClick');
const plasma = document.getElementById('hidden');
const textPlasma = document.getElementById('plasma');
gasBth.addEventListener('click', () => {
    plasma.style.opacity = 1;
    overlay.classList.add('active');
    document.body.classList.add('shake');
    setTimeout(() => {
        overlay.classList.remove('active');
        document.body.classList.remove('shake');
    }, 450);
    glitchText(textPlasma, 'Plasma');
});
