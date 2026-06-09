/**
 * Nav: scroll state, mobile panel, smooth scroll.
 */
(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var nav = document.querySelector('.js-nav');
    var panel = document.querySelector('.js-nav-panel');
    var burger = document.querySelector('.js-nav-burger');
    var open = document.querySelector('.js-burger-open');
    var close = document.querySelector('.js-burger-close');
    var hero = document.querySelector('.js-hero');
    if (hero) {
      /* Pequeño delay para asegurar que el paint ocurra */
      window.requestAnimationFrame(function () {
        hero.classList.add('is-loaded');
      });
    }
    if (!nav) return;

    /* Scroll: agregar clase is-scrolled */
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = window.scrollY || window.pageYOffset;
        if (y > 40) nav.classList.add('is-scrolled');
        else nav.classList.remove('is-scrolled');
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* Burger */
    if (burger && panel) {
      burger.addEventListener('click', function () {
        var isOpen = panel.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        if (open) open.hidden = isOpen;
        if (close) close.hidden = !isOpen;
      });
      panel.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          panel.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
          if (open) open.hidden = false;
          if (close) close.hidden = true;
        }
      });
    }

    /* Smooth scroll para anchors internos */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        if (!href || href === '#' || href.length < 2) return;
        var target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  });
})();
