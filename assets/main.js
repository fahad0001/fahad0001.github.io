// Small, dependency-free behaviour for the portfolio.
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Remove the service worker that the old Gatsby site installed, so visitors get the new site.
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (r) { r.unregister(); });
    }).catch(function () {});
    if (window.caches && caches.keys) {
      caches.keys().then(function (keys) { keys.forEach(function (k) { caches.delete(k); }); }).catch(function () {});
    }
  }

  // ---- Theme toggle ----
  var toggle = document.querySelector('.theme-toggle');
  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function labelToggle() {
    if (!toggle) return;
    toggle.setAttribute('aria-label', currentTheme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
  if (toggle) {
    labelToggle();
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      labelToggle();
    });
  }

  // ---- Header border on scroll ----
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Mobile navigation ----
  var nav = document.querySelector('.site-nav');
  var navToggle = document.querySelector('.nav-toggle');
  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = 'Menu';
      }
    });
  }

  // ---- Current section in the navigation ----
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  if ('IntersectionObserver' in window && links.length) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = byId[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach(function (l) { l.removeAttribute('aria-current'); });
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
  }

  // ---- Pipeline: one requirement travels through the five gates ----
  var pipeline = document.querySelector('.pipeline');
  var replay = document.querySelector('.replay');
  var stages = pipeline ? Array.prototype.slice.call(pipeline.querySelectorAll('.stage')) : [];
  var timers = [];

  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function play() {
    if (!pipeline || !stages.length) return;
    clearTimers();
    pipeline.classList.remove('is-done');
    pipeline.classList.add('is-playing');
    pipeline.style.setProperty('--p', 0);
    stages.forEach(function (s) { s.classList.remove('is-reached'); });
    if (replay) replay.hidden = true;

    var step = 0;
    function reach() {
      var current = stages[step];
      pipeline.style.setProperty('--p', step);
      // Light the gate when the token arrives, not when it leaves.
      timers.push(setTimeout(function () { current.classList.add('is-reached'); }, step === 0 ? 0 : 600));
      step += 1;
      if (step < stages.length) {
        timers.push(setTimeout(reach, 900));
      } else {
        timers.push(setTimeout(function () {
          pipeline.classList.add('is-done');
          if (replay) replay.hidden = false;
        }, 700));
      }
    }
    timers.push(setTimeout(reach, 500));
  }

  if (pipeline && !reduceMotion) {
    // Start when the pipeline is on screen, once.
    if ('IntersectionObserver' in window) {
      var started = false;
      var io = new IntersectionObserver(function (entries) {
        if (!started && entries[0].isIntersecting) { started = true; io.disconnect(); play(); }
      }, { threshold: 0.4 });
      io.observe(pipeline);
    } else {
      play();
    }
    if (replay) replay.addEventListener('click', play);
  }

  // ---- Footer year ----
  var year = document.querySelector('.year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
