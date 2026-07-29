/* HMK 스토리지 — 사이트 인터랙션
   의존성 없음. 모든 동작은 prefers-reduced-motion을 존중합니다. */
(function () {
  'use strict';

  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 모바일 메뉴 ---------- */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        drawer.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  /* ---------- 유닛 그리드 채우기 ----------
     자기 자리를 채운 유닛과 빈 유닛을 섞어 실제 매장의 가동 상태처럼 보이게 합니다. */
  document.querySelectorAll('[data-units]').forEach(function (el) {
    var n = parseInt(el.getAttribute('data-units'), 10) || 60;
    var fill = parseFloat(el.getAttribute('data-fill') || '0.7');
    var accent = parseInt(el.getAttribute('data-accent') || '0', 10);
    var html = '';
    for (var i = 0; i < n; i++) {
      var cls = '';
      if (accent && i < accent) cls = ' class="a"';
      else if (Math.random() < fill) cls = ' class="f"';
      html += '<i' + cls + ' style="--i:' + (calm ? 0 : i) + '"></i>';
    }
    el.innerHTML = html;
  });

  /* ---------- 스크롤 리빌 + 차트 진입 ---------- */
  var targets = document.querySelectorAll('.rv, [data-w], [data-h]');
  function activate(el) {
    el.classList.add('in');
    var w = el.getAttribute('data-w');
    var h = el.getAttribute('data-h');
    if (w) el.style.width = w;
    if (h) el.style.height = h;
  }
  if (!('IntersectionObserver' in window) || calm) {
    targets.forEach(activate);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var d = parseInt(el.getAttribute('data-delay') || '0', 10);
        setTimeout(function () { activate(el); }, d);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 가로 스크롤이 필요한 표에만 안내 붙이기 ---------- */
  function tableHints() {
    document.querySelectorAll('.tbl-x').forEach(function (el) {
      var need = el.scrollWidth > el.clientWidth + 4;
      var hint = el.nextElementSibling;
      var has = hint && hint.classList && hint.classList.contains('tbl-hint');
      if (need && !has) {
        var d = document.createElement('p');
        d.className = 'tbl-hint';
        d.textContent = '표를 좌우로 밀어서 보실 수 있습니다';
        el.parentNode.insertBefore(d, el.nextSibling);
      } else if (!need && has) {
        hint.remove();
      }
    });
  }
  tableHints();
  var rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(tableHints, 200);
  });

  /* ---------- 현재 연도 ---------- */
  var y = document.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();
})();
