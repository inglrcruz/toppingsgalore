const COLORS = ['#FC248E', '#05CBD8', '#FFC93C', '#7BD389', '#702314', '#FFFFFF'];

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Bursts a handful of sprinkles from a point on the page (viewport coords). */
export function burst(x: number, y: number, count = 18) {
  if (reduced()) return;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 110;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 40;
    const rot = Math.random() * 720 - 360;
    Object.assign(s.style, {
      position: 'fixed',
      left: `${x}px`,
      top: `${y}px`,
      width: '14px',
      height: '5px',
      borderRadius: '4px',
      background: COLORS[i % COLORS.length],
      boxShadow: '0 0 0 1.5px #702314',
      pointerEvents: 'none',
      zIndex: '100',
    });
    s.setAttribute('aria-hidden', 'true');
    document.body.appendChild(s);
    s.animate(
      [
        { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${rot / 2}deg)`, opacity: 1, offset: 0.6 },
        { transform: `translate(calc(-50% + ${dx * 1.1}px), calc(-50% + ${dy + 120}px)) rotate(${rot}deg)`, opacity: 0 },
      ],
      { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.4,1)' }
    ).onfinish = () => s.remove();
  }
}

/** Bursts from the centre of an element. */
export function burstFrom(el: Element, count?: number) {
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, count);
}
