export function observePlayback(element, update) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  function sync() {
    update(visible && !document.hidden && !motion.matches);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(element);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  return () => {
    observer.disconnect();
    motion.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
  };
}
