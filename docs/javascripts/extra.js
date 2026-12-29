(function () {
  var logo = document.querySelector(".md-header__button.md-logo");
  var title = document.querySelector(".md-header__topic:first-child .md-ellipsis");
  if (!logo || !title) return;
  var link = document.createElement("a");
  link.href = logo.href;
  link.textContent = title.textContent.trim();
  title.replaceChildren(link);
})();

document.querySelectorAll("a[href^='http']").forEach(function (link) {
  if (link.hostname === location.hostname) return;
  link.target = "_blank";
  link.rel = "noopener";
});

// data-width and data-height are the largest size of the demo in CSS pixels; it shrinks to fit narrower pages.
// The demo build renders at the size of its frame, so the frame is never scaled.
document.querySelectorAll(".evp-demo").forEach(function (demo) {
  var screen = demo.querySelector(".evp-demo__screen");
  var run = demo.querySelector(".evp-demo__run");
  var fullscreen = demo.querySelector(".evp-demo__fullscreen");
  var frame = null;

  screen.style.maxWidth = demo.dataset.width + "px";
  screen.style.aspectRatio = demo.dataset.width + " / " + demo.dataset.height;

  run.addEventListener("click", function () {
    frame = document.createElement("iframe");
    frame.src = demo.dataset.src;
    frame.title = "Edy's Vehicle Physics live demo";
    frame.allow = "fullscreen; gamepad";
    screen.replaceChildren(frame);
    fullscreen.hidden = false;
    frame.focus({ preventScroll: true });
  });

  fullscreen.addEventListener("click", function () {
    frame.requestFullscreen();
  });

  document.addEventListener("fullscreenchange", function () {
    if (frame) frame.focus({ preventScroll: true });
  });
});
