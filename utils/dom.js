// Small browser helpers shared by components and plugins. Client-side only (the app runs as an SPA).

export function prefersReducedMotion() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Calls `handler` at most once per animation frame while the page scrolls, and once straight away.
// Returns a function that removes the listener.
export function onScrollFrame(handler) {
  let queued = false;
  const listener = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => {
      queued = false;
      handler();
    });
  };
  window.addEventListener('scroll', listener, { passive: true });
  handler();
  return () => window.removeEventListener('scroll', listener);
}

// 0 at the top of the page, 1 at the bottom.
export function scrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollable <= 0) return 0;
  return Math.min(1, Math.max(0, window.pageYOffset / scrollable));
}
