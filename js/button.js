const spin = document.getElementById('spin');
const text = document.getElementById('alter');
const overlay = document.getElementById('glitch-overlay');

function glitchText(element, finalString) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
  let iteration = 0;

  const interval = setInterval(() => {
    element.innerText = finalString
      .split('')
      .map((letter, index) => {
        if (index < iteration) return finalString[index];
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join('');

    if (iteration >= finalString.length) {
      clearInterval(interval);
    }
    iteration += 1 / 2;
  }, 60);
}

spin.addEventListener('click', () => {
  spin.classList.add('spin');
  overlay.classList.add('active');
  document.body.classList.add('shake');
  setTimeout(() => {
    overlay.classList.remove('active');
    document.body.classList.remove('shake');
  }, 450);
  glitchText(text, 'Reimagined...');
}, { once: true });
