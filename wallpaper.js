/* ==========================================================================
   WALLPAPER

   The rotating background, shared by every page that wants one. It drives
   any element carrying data-wallpaper, so the desktop and the scroll deck
   use the same pictures and the same list without either owning it.

   Each entry carries its own `ink`, because on the desktop the menu bar and
   the icon labels sit straight on the picture with no panel behind them. A
   pale sky needs dark ink; a black hole needs white. Getting it wrong does
   not look slightly off, it makes the menu bar disappear, so it is declared
   per image rather than guessed:

     { src: "img/wall-9.jpg", ink: "dark"  }   // pale image, dark text
     { src: "img/wall-9.jpg", ink: "light" }   // dark image, white text

   Judge it by the TOP of the image, which is where the menu bar lands, not
   by the picture as a whole. Glass also takes its character from whatever is
   behind it, so a flat image makes the sidebar look like a grey panel.

   Under prefers-reduced-motion it picks one and stays there. A background
   that changes under you is exactly the kind of motion that setting is for.
   ========================================================================== */

/* wall-1 to wall-4 (the paintings) are no longer in the rotation but stay in
   img/: wall-1 is still the default deck backdrop in desktop.css. */
/* wall-5, wall-6, wall-8 and Week 5's iOS beach stay in img/ to bring back:
     { src: "img/wall-5.jpg", ink: "dark" },   pink, sparkles and a cat
     { src: "img/wall-6.jpg", ink: "dark" },   pastel ocean, fish and rays
     { src: "img/wall-8.jpg", ink: "dark" },   iridescent marble, sparkles
     { src: "img/w5/ios-beach-background.jpg", ink: "dark" },   teal sea */
/* wall-9 to wall-12 stay in img/ to bring back:
     { src: "img/wall-9.jpg",  ink: "light" },   night field, a girl with a star wand
     { src: "img/wall-10.jpg", ink: "light" },   bubbles and stars on a dark sky
     { src: "img/wall-11.jpg", ink: "light" },   hands of star confetti, blue gingham
     { src: "img/wall-12.jpg", ink: "light" },   flowers in sand, at night */
/* wall-13 to wall-16 stay in img/ to bring back:
     { src: "img/wall-16.jpg", ink: "light" },   pastel flower field under planets
     { src: "img/wall-13.jpg", ink: "light" },   crescent moon, pastel clouds, glowing birds
     { src: "img/wall-14.jpg", ink: "light" },   glitter night, a bunny, a cat and a bear afloat
     { src: "img/wall-15.jpg", ink: "light" },   a girl on a golden magic circle of flowers */
/* An entry can be a picture (`src`) or a CSS gradient (`css`). The one below
   is a plain blue gradient in the manner of a macOS default wallpaper. The
   same string is Week 9's deck `background` in course.js. */
var WALLPAPERS = [
  { css: "radial-gradient(90% 70% at 15% 110%, #9bd8ff 0%, transparent 60%), radial-gradient(80% 60% at 95% 85%, #5ea8ff 0%, transparent 60%), radial-gradient(100% 80% at 70% -10%, #0a3a9c 0%, transparent 65%), linear-gradient(165deg, #0b2a7a 0%, #1f6fe0 55%, #7cc4ff 100%)", ink: "light" },
];

var WALL_EVERY = 30000;   /* ms between changes */

(function wallpaper() {
  "use strict";

  var host = document.querySelector("[data-wallpaper]");
  if (!host || !WALLPAPERS.length) return;

  var INK = {
    dark: {
      ink: "#23241f",
      shade: "0 1px 2px rgba(255,255,255,.7), 0 0 10px rgba(255,255,255,.45)",
      hover: "rgba(0, 0, 0, .1)",
    },
    light: {
      ink: "#ffffff",
      shade: "0 1px 2px rgba(0,0,0,.55), 0 0 12px rgba(0,0,0,.4)",
      hover: "rgba(255, 255, 255, .2)",
    },
  };

  var root = document.documentElement.style;
  var css = function (w) { return w.css || 'url("' + w.src + '")'; };
  var at = 0;   /* always the first entry in WALLPAPERS on load, then rotates */
  var layer = "a";

  function wearInk(w) {
    var k = INK[w.ink] || INK.dark;
    root.setProperty("--desk-ink", k.ink);
    root.setProperty("--desk-shade", k.shade);
    root.setProperty("--desk-hover", k.hover);
  }

  host.style.setProperty("--shot-a", css(WALLPAPERS[at]));
  wearInk(WALLPAPERS[at]);

  if (WALLPAPERS.length < 2 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  /* Hold every file in cache before it is ever faded to, so a crossfade never
     catches an image mid-download and flashes the gradient underneath. */
  WALLPAPERS.forEach(function (w) { if (w.src) new Image().src = w.src; });

  setInterval(function () {
    if (document.hidden) return;          /* no point animating an unseen tab */
    at = (at + 1) % WALLPAPERS.length;
    var next = layer === "a" ? "b" : "a";
    host.style.setProperty("--shot-" + next, css(WALLPAPERS[at]));
    /* let the new layer paint before it is faded up */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        host.dataset.layer = next;
        layer = next;
        wearInk(WALLPAPERS[at]);          /* ink changes with the picture */
      });
    });
  }, WALL_EVERY);
})();
