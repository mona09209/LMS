
// On page load or when changing themes, best to add inline in `head` to avoid FOUC
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
} else {
    document.documentElement.classList.remove('dark')
}


var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

// Change the icons inside the button based on previous settings
if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    themeToggleLightIcon.classList.remove('hidden');
} else {
    themeToggleDarkIcon.classList.remove('hidden');
}

var themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', function() {

    // toggle icons inside button
    themeToggleDarkIcon.classList.toggle('hidden');
    themeToggleLightIcon.classList.toggle('hidden');

    // if set via local storage previously
    if (localStorage.getItem('color-theme')) {
        if (localStorage.getItem('color-theme') === 'light') {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        }

    // if NOT set via local storage previously
    } else {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('color-theme', 'light');
        } else {
            document.documentElement.classList.add('dark');
            localStorage.setItem('color-theme', 'dark');
        }
    }
    
});


// Scroll Reveal Animation
ScrollReveal().reveal('.hero-info', {
  delay: 200,
  distance: '30px', /* قلل المسافة */
  origin: 'right', /* بدل right إلى bottom */
  duration: 1000,
  easing: 'ease-in-out',
   reset: false,   // يخلي العنصر يرجع مكانو بعد الأنيميشن
  cleanup: true 
});
ScrollReveal().reveal('.feature', {
  delay: 200,
  distance: '30px', /* قلل المسافة */
  origin: 'bottom', /* بدل right إلى bottom */
  duration: 1000,
  easing: 'ease-in-out',
  interval: 200, /* أضف هذا السطر لتأخير كل عنصر */
   reset: false,   // يخلي العنصر يرجع مكانو بعد الأنيميشن
  cleanup: true 
});
ScrollReveal().reveal('.blog', {
  delay: 200,
  distance: '30px', /* قلل المسافة */
  origin: 'bottom', /* بدل right إلى bottom */
  duration: 1000,
  easing: 'ease-in-out',
   reset: false,   // يخلي العنصر يرجع مكانو بعد الأنيميشن
  cleanup: true ,
  interval: 200, /* أضف هذا السطر لتأخير كل عنصر */
});
ScrollReveal().reveal('.newsletter', {
  delay: 200,
  distance: '30px', /* قلل المسافة */
  origin: 'bottom', /* بدل right إلى bottom */
  duration: 1000,
  easing: 'ease-in-out',
   reset: false,   // يخلي العنصر يرجع مكانو بعد الأنيميشن
  cleanup: true 
});


// Initialize Swiper
const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,              // يعمل تكرار مستمر
  grabCursor: true,        // المؤشر يتحول ليد عند السحب
  centeredSlides: false,   // خليه false عشان الكروت ما تنضغط للنص
  autoHeight: true,
  navigation: {
    nextEl: '.btn-next',
    prevEl: '.btn-prev',
  },

  slidesPerView: 1,        // الموبايل: كارت واحد
  spaceBetween: 20,        // مسافة بين الكروت

  // Responsive breakpoints
  breakpoints: {
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    992: {
      slidesPerView: 3,
      spaceBetween: 25,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 30,
    }
  }
});



