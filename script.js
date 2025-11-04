document.addEventListener('DOMContentLoaded', function () {
    let slideIndex = 0;
    const slides = document.querySelectorAll('.floating-slideshow .slide');
    const prevBtn = document.querySelector('.floating-slideshow .prev');
    const nextBtn = document.querySelector('.floating-slideshow .next');
    let slideInterval;

    if (slides.length === 0) {
        console.warn('Slideshow element not found or no slides available.');
        return;
    }

    /**
     * @param {number} index - Index slide yang akan ditampilkan.
     */
    function showSlide(index) {
        slideIndex = (index + slides.length) % slides.length; 

        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === slideIndex);
        });
    }

    function nextSlide() {
        showSlide(slideIndex + 1);
    }

    function prevSlide() {
        showSlide(slideIndex - 1);
    }

    function startSlideShow() {
        stopSlideShow(); 
        slideInterval = setInterval(nextSlide, 4000);
    }

    function stopSlideShow() {
        clearInterval(slideInterval);
        slideInterval = null;
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopSlideShow();
            prevSlide();
            startSlideShow();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopSlideShow();
            nextSlide();
            startSlideShow();
        });
    }

    const slideshowContainer = document.querySelector('.floating-slideshow');
    if (slideshowContainer) {
        slideshowContainer.addEventListener('mouseenter', stopSlideShow);
        slideshowContainer.addEventListener('mouseleave', startSlideShow);
    }
    
    showSlide(slideIndex);
    startSlideShow();

    const mainSlides = document.querySelectorAll('.slideshow .slide');
    let mainIndex = 0;

if (mainSlides.length > 0) {
  setInterval(() => {
    mainSlides.forEach((s, i) => s.classList.toggle('active', i === mainIndex));
    mainIndex = (mainIndex + 1) % mainSlides.length;
  }, 4000);
}

});