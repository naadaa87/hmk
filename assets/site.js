/* HMK 스토리지 — 공통 스크립트 */
(function () {
  "use strict";

  /* 모바일 메뉴 */
  var burger = document.querySelector(".burger");
  var drawer = document.querySelector(".drawer");
  if (burger && drawer) {
    burger.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* 등장 애니메이션 + 차트 게이지 */
  var toReveal = document.querySelectorAll(".rv");
  var fill = function (root) {
    root.querySelectorAll(".bar-f[data-w]").forEach(function (el) {
      el.style.width = el.getAttribute("data-w");
    });
    root.querySelectorAll(".col-b[data-h]").forEach(function (el) {
      el.style.height = el.getAttribute("data-h");
    });
  };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          fill(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    toReveal.forEach(function (el) { io.observe(el); });
  } else {
    toReveal.forEach(function (el) { el.classList.add("in"); fill(el); });
  }
  /* rv 밖의 차트도 채움 */
  fill(document);

  /* 표 가로 스크롤 힌트 (넘칠 때만 표시) */
  document.querySelectorAll(".tbl-x").forEach(function (box) {
    var hint = box.nextElementSibling;
    if (!hint || !hint.classList.contains("tbl-hint")) return;
    var check = function () {
      hint.style.display = box.scrollWidth > box.clientWidth + 4 ? "flex" : "none";
    };
    check();
    window.addEventListener("resize", check);
  });

  /* 연도 */
  var y = document.getElementById("y");
  if (y) y.textContent = new Date().getFullYear();
})();
