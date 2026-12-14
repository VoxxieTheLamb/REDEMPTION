let ldm = false;
const ldmBtn = document.getElementById('ldm');
ldmBtn.addEventListener('click', () => {
    ldm = !ldm;
    if (!ldm) initStarryBg();
    ldmBtn.style.backgroundColor = (ldm) ? '#c10000' : '#113355'
    ldmBtn.innerText = (ldm) ? 'Disable Low Detail Mode' : "Enable Low Detail Mode"
});
