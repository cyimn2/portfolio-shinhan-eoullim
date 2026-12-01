/* 1920 stage scaling + scroll reveal (우아한형제들 퍼블리싱과 동일한 방식) */
(function () {
  'use strict';

  var root = document.documentElement;
  var BASE_W = 1920;

  root.classList.add('js');

  /* 1920에서 1:1, 넓으면 가운데(확대 없음), 좁으면 비율 축소 */
  function fit() {
    var s = Math.min(1, window.innerWidth / BASE_W);
    root.style.setProperty('--s', s.toFixed(5));
  }
  fit();
  window.addEventListener('resize', fit, { passive: true });

  /* 같은 줄의 카드/화면은 순서대로: data-stagger 컨테이너의 .reveal 자식에 --d 부여 */
  document.querySelectorAll('[data-stagger]').forEach(function (box) {
    var step = parseFloat(box.getAttribute('data-stagger')) || 0.08;
    box.querySelectorAll(':scope > .reveal').forEach(function (el, i) {
      el.style.setProperty('--d', (i * step).toFixed(2) + 's');
    });
  });

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }

  function play(el) {
    if (el.classList.contains('is-in')) return;
    el.classList.add('is-in');
    io.unobserve(el);
    el.addEventListener('transitionend', function done(ev) {
      if (ev.target !== el || ev.propertyName !== 'translate') return;
      el.classList.add('is-done');
      el.removeEventListener('transitionend', done);
    });
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) play(e.target); });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });
  items.forEach(function (el) { io.observe(el); });

  /* 빠른 스크롤·점프로 지나친 요소도 재생 */
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var limit = window.innerHeight * 0.88;
      items.forEach(function (el) {
        if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < limit) play(el);
      });
    });
  }, { passive: true });
})();
