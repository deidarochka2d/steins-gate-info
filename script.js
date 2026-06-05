const zoomImg = document.querySelectorAll('.gallery img');

zoomImg.forEach(img => {
    img.addEventListener('click', function() {
        this.classList.toggle('zoom');
    });
});