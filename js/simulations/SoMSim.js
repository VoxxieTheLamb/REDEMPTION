const heatSlider = document.getElementById('heatSlider');
const display = document.getElementById('Thermal');
heatSlider.addEventListener('input', (event) => {
  const val = event.target.value;
  display.textContent = `${val}K`;

});
