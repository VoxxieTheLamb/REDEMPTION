const directions = ['from-left', 'from-right', 'from-top', 'from-bottom'];
const items = document.querySelectorAll('.scroll-item');
items.forEach(item => {
  const randomDir = directions[Math.floor(Math.random() * directions.length)];
  item.classList.add(randomDir);
});
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    } else {
      entry.target.classList.remove('is-visible');
    }
  });
}, {
  threshold: 0.15
});

items.forEach(item => observer.observe(item));
