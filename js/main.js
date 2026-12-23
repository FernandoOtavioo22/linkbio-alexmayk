(function () {
  var s = window.SITE || {}, root = document.documentElement;
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var u = s.links && s.links[a.dataset.link];
    if (u) a.href = u;
  });
  document.querySelectorAll("[data-texto]").forEach(function (e) {
    var t = s.textos && s.textos[e.dataset.texto];
    if (t) e.textContent = t;
  });

  // As figuras sobem de trás do card na primeira vez que ele aparece.
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("anima");
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
    });
  }, { threshold: 0.2 });
  var cards = [].slice.call(document.querySelectorAll(".card"));
  cards.forEach(function (c) { io.observe(c); });

  // Profundidade: a figura desce até 22px enquanto o card sobe pela tela.
  var pedido = 0;
  function medir() {
    pedido = 0;
    var h = innerHeight;
    var pos = cards.map(function (c) { return c.getBoundingClientRect(); });
    cards.forEach(function (c, i) {
      var r = pos[i];
      if (r.bottom < -80 || r.top > h + 80) return;
      var t = 1 - (r.top + r.height / 2) / h;
      c.style.setProperty("--p", (Math.max(0, Math.min(1, t)) * 22).toFixed(1) + "px");
    });
  }
  function agendar() { if (!pedido) pedido = requestAnimationFrame(medir); }
  addEventListener("scroll", agendar, { passive: true });
  addEventListener("resize", agendar);
  medir();

  // Com mouse, o card inclina até 3 graus na direção do ponteiro.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) cards.forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var x = (e.clientX - c.offsetParent.getBoundingClientRect().left - c.offsetLeft) / c.offsetWidth - 0.5;
      var y = (e.clientY - c.offsetParent.getBoundingClientRect().top - c.offsetTop) / c.offsetHeight - 0.5;
      c.style.setProperty("--ry", (x * 6).toFixed(2) + "deg");
      c.style.setProperty("--rx", (y * -6).toFixed(2) + "deg");
    });
    c.addEventListener("pointerleave", function () {
      c.style.removeProperty("--ry"); c.style.removeProperty("--rx");
    });
  });
})();
