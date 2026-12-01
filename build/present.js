// Two modes for a deck page.
// ?s=N  : render mode for build.py, shows slide N only at 1920x1080.
// else  : presenter mode in the browser. Arrow keys, Space, PageUp/PageDown, Home/End, swipe or the buttons move;
//         F toggles fullscreen; the URL hash (#3) keeps the current slide.
(function () {
  const slides = [...document.querySelectorAll(".slide")];
  const s = new URLSearchParams(location.search).get("s");
  if (s) {
    document.body.classList.add("one");
    slides[s - 1].classList.add("on");
    return;
  }
  document.body.classList.add("present");
  const stage = document.createElement("div");
  stage.className = "stage";
  slides.forEach(el => stage.appendChild(el));
  document.body.prepend(stage);

  const bar = document.createElement("div");
  bar.className = "bar";
  bar.innerHTML = '<a class="home" href="../index.html">All decks</a>' +
    '<button class="prev" aria-label="Previous slide">&larr;</button><span class="count"></span>' +
    '<button class="next" aria-label="Next slide">&rarr;</button>' +
    '<button class="fs" aria-label="Fullscreen">Fullscreen (F)</button><a class="pdf">PDF</a>';
  bar.querySelector(".pdf").href = encodeURIComponent(location.pathname.split("/").slice(-2, -1)[0]) + ".pdf";
  document.body.appendChild(bar);
  const count = bar.querySelector(".count");

  let i = 0;
  function show(n) {
    i = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((el, k) => el.classList.toggle("on", k === i));
    count.textContent = (i + 1) + " / " + slides.length;
    history.replaceState(null, "", "#" + (i + 1));
  }
  function fit() {
    const k = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = "translate(-50%,-50%) scale(" + k + ")";
  }
  function fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  }

  addEventListener("keydown", e => {
    if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); show(i + 1); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); show(i - 1); }
    else if (e.key === "Home") show(0);
    else if (e.key === "End") show(slides.length - 1);
    else if (e.key === "f" || e.key === "F") fullscreen();
  });
  bar.querySelector(".prev").onclick = () => show(i - 1);
  bar.querySelector(".next").onclick = () => show(i + 1);
  bar.querySelector(".fs").onclick = fullscreen;
  let x0 = null;
  addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  const fromHash = () => show((parseInt(location.hash.slice(1), 10) || 1) - 1);
  addEventListener("hashchange", fromHash);
  addEventListener("resize", fit);
  fit();
  fromHash();
})();
