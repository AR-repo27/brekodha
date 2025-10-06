AOS.init({ once: true, duration: 800, offset: 200 });

// Slick initialisation
$(document).ready(function () {
  $('.testimonial-slider').slick({
    centerMode: true,
    centerPadding: '0px',
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    dots: true,
    loop: true,
    pauseOnHover: false,
    cssEase: 'cubic-bezier(.4,0,.2,1)',   // smooth
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1, centerPadding: '0px' } }
    ]
  });

  $('.meal_wrapper').slick({
    centerMode: true,
    centerPadding: '0px',
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    dots: true,
    loop: true,
    pauseOnHover: false,
    cssEase: 'cubic-bezier(.4,0,.2,1)',   // smooth
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } }
    ]
  });

  $('.about_img_wrapper').slick({
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
    dots: false,
    loop: true,
    pauseOnHover: false,
    fade: true,
    speed: 500,
    cssEase: 'ease-in-out',

  });


});





/* new class added */
$(window).on('scroll', function () {
  if ($(this).scrollTop() > 100) {
    $('.main_header').addClass('scrolled');
  } else {
    $('.main_header').removeClass('scrolled');
  }
});

