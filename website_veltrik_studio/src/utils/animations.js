export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function setCursorState(label = '', active = false) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('veltrix:cursor', {
      detail: { label, active },
    })
  );
}

export function getJakartaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toTimeString().slice(0, 8);
  }
}
