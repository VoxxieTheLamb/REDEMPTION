if(!ldm){
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollableHeight <= 0) return;
        const scrollRatio = Math.min(1, Math.max(0, scrollTop / scrollableHeight));
        const blueValue = Math.round(scrollRatio * 255);
        const blueHex = blueValue.toString(16).padStart(2, '0');
        const redValue = Math.round(scrollRatio * 70);
        const redHex = redValue.toString(16).padStart(2, '0');
        const greenValue = Math.round(scrollRatio * 80);
        const greenHex = greenValue.toString(16).padStart(2, '0');
        const hexColor = `#${redHex}${greenHex}${blueHex}`;
        document.documentElement.style.setProperty('--theme-color', '#000000'/*`${hexColor}`*/);
        console.log(hexColor);
    });
}
