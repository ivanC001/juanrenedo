document.addEventListener('DOMContentLoaded', function () {
    // 1. Inicializamos las miniaturas primero
    var sliderThumbs = new Swiper(".thumb-slider", {
        spaceBetween: 10,
        slidesPerView: 6,
        freeMode: true,
        watchSlidesProgress: true,
    });

    // 2. Inicializamos el principal vinculado a las miniaturas
    var sliderMain = new Swiper(".main-slider", {
        effect: "fade", // Para que las tarjetas no se empujen
        crossFade: true,
        loop: true,
        loopedSlides: 12, // <--- Obligatorio para 12 libros
        speed: 600,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        thumbs: {
            swiper: sliderThumbs,
        },
    });
});