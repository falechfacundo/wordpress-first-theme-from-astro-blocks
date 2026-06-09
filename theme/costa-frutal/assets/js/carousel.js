/**
 * Carousel: testimonios (sin librerías).
 */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function init() {
    var carousel = document.querySelector('.js-carousel');
    if (!carousel) return;

    var track = carousel.querySelector('.js-carousel-track');
    var slides = $$('.js-carousel-slide', carousel);
    var prev = carousel.querySelector('.js-carousel-prev');
    var next = carousel.querySelector('.js-carousel-next');
    var dotsWrap = carousel.querySelector('.js-carousel-dots');
    if (!track || slides.length === 0) return;

    var index = 0;
    var perView = 1;

    function computePerView() {
      var w = window.innerWidth;
      if (w >= 1024) perView = 3;
      else if (w >= 700) perView = 2;
      else perView = 1;
    }

    function slideWidth() {
      if (!slides[0]) return 0;
      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap || '0') || 0;
      return slides[0].offsetWidth + gap;
    }

    function maxIndex() {
      return Math.max(0, slides.length - perView);
    }

    function renderDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      var max = maxIndex();
      for (var i = 0; i <= max; i++) {
        var d = document.createElement('button');
        d.type = 'button';
        d.className = 'cf-carousel__dot' + (i === index ? ' is-active' : '');
        d.setAttribute('aria-label', 'Slide ' + (i + 1));
        (function (target) {
          d.addEventListener('click', function () { goTo(target); });
        })(i);
        dotsWrap.appendChild(d);
      }
    }

    function apply() {
      var max = maxIndex();
      if (index > max) index = max;
      if (index < 0) index = 0;
      var x = -(index * slideWidth());
      track.style.transform = 'translate3d(' + x + 'px,0,0)';
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === max;
      if (dotsWrap) {
        $$('.cf-carousel__dot', dotsWrap).forEach(function (d, i) {
          d.classList.toggle('is-active', i === index);
          d.style.width = i === index ? '28px' : '8px';
        });
      }
    }

    function goTo(i) {
      index = Math.max(0, Math.min(i, maxIndex()));
      apply();
    }

    if (prev) prev.addEventListener('click', function () { goTo(index - 1); });
    if (next) next.addEventListener('click', function () { goTo(index + 1); });

    /* Touch */
    var startX = 0, dx = 0, dragging = false;
    track.addEventListener('touchstart', function (e) { dragging = true; startX = e.touches[0].clientX; dx = 0; }, { passive: true });
    track.addEventListener('touchmove',  function (e) { if (!dragging) return; dx = e.touches[0].clientX - startX; }, { passive: true });
    track.addEventListener('touchend',   function () {
      if (!dragging) return;
      dragging = false;
      if (Math.abs(dx) > 40) {
        if (dx < 0) goTo(index + 1);
        else goTo(index - 1);
      }
    });

    function reflow() { computePerView(); renderDots(); apply(); }
    window.addEventListener('resize', reflow);
    computePerView();
    renderDots();
    apply();
  }

  ready(init);
})();
