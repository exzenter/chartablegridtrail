/**
 * WordPress Interactivity API — Frontend view script.
 *
 * Handles hover trail effect, touch pointer tracking, and
 * IntersectionObserver-based activation for CPU savings.
 */
import { store, getContext, getElement } from "@wordpress/interactivity";

/** Cache the media query result — avoids per-event matchMedia calls. */
let isTouchDevice = null;
function isTouch() {
  if (isTouchDevice === null) {
    isTouchDevice = window.matchMedia(
      "(hover: none) and (pointer: coarse)",
    ).matches;
  }
  return isTouchDevice;
}

/**
 * IntersectionObserver — toggles `data-visible` on each block wrapper.
 * CSS uses this to disable transitions & pointer-events when offscreen.
 */
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.dataset.visible = "";
      } else {
        delete entry.target.dataset.visible;
        // Clear any lingering hover state when leaving viewport
        entry.target
          .querySelector("[data-hover]")
          ?.removeAttribute("data-hover");
      }
    }
  },
  { rootMargin: "50px" },
);

// Observe all trail-grid blocks on the page
document.querySelectorAll(".wp-block-trail-grid-block").forEach((el) => {
  observer.observe(el);
});

store("trail-grid/block", {
  actions: {
    onPointerMove(event) {
      if (!isTouch()) return;
      const grid = event.currentTarget;
      grid.querySelector("[data-hover]")?.removeAttribute("data-hover");
      const target = document.elementFromPoint(event.clientX, event.clientY);
      if (target && grid.contains(target)) {
        target.dataset.hover = "true";
      }
    },

    onPointerLeave(event) {
      if (!isTouch()) return;
      event.currentTarget
        .querySelector("[data-hover]")
        ?.removeAttribute("data-hover");
    },
  },
});
