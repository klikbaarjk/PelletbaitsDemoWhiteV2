/* Pelletbaits Static Demo — theme.js */
(function () {
  'use strict';

  /* --- Scroll header shadow --- */
  var siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    window.addEventListener('scroll', function () {
      siteHeader.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* --- Language dropdown --- */
  function initLangDropdown() {
    var wrap = document.getElementById('lang-wrap');
    var btn  = document.getElementById('lang-btn');
    var drop = document.getElementById('lang-dropdown');
    if (!wrap || !btn || !drop) return;

    function openDrop()  { drop.classList.add('is-open');    btn.setAttribute('aria-expanded', 'true');  }
    function closeDrop() { drop.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      drop.classList.contains('is-open') ? closeDrop() : openDrop();
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) closeDrop();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrop();
    });
  }

  /* --- Mobile nav --- */
  var mobileNav   = document.getElementById('mobile-nav');
  var mobileOpen  = document.getElementById('mobile-nav-open');
  var mobileClose = document.getElementById('mobile-nav-close');

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    if (mobileOpen) mobileOpen.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    if (mobileOpen) mobileOpen.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileOpen)  mobileOpen.addEventListener('click', openMobileNav);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileNav);

  /* --- Cart drawer (static demo — geen Shopify API) --- */
  var cartDrawer  = document.getElementById('cart-drawer');
  var cartOverlay = document.getElementById('cart-overlay');
  var cartClose   = document.getElementById('cart-drawer-close');

  function openCartDrawer() {
    if (!cartDrawer) return;
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    if (cartOverlay) cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCartDrawer() {
    if (!cartDrawer) return;
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    if (cartOverlay) cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-cart-open]')) { e.preventDefault(); openCartDrawer(); }
  });
  if (cartClose)   cartClose.addEventListener('click', closeCartDrawer);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);

  /* --- Scroll animations --- */
  function initAnimations() {
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var els = document.querySelectorAll('[data-anim]');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('anim-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = el.dataset.animDelay;
        if (delay) el.style.transitionDelay = delay + 'ms';
        el.classList.add('anim-visible');
        observer.unobserve(el);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { observer.observe(el); });
  }

  /* --- Escape key --- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMobileNav(); closeCartDrawer(); }
  });

  document.addEventListener('DOMContentLoaded', function () {
    initLangDropdown();
    initAnimations();
  });
})();
