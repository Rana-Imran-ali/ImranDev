import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(false);
  const curRef = useRef(null);
  const pos = useRef({ x: -100, y: -100, tx: -100, ty: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    let rafId;
    const animate = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.22;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.22;
      if (curRef.current) {
        curRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    const onMove = (e) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      setActive(true);

      const target = e.target.closest('[data-cur]');
      if (target) {
        setLabel(target.getAttribute('data-cur') || '');
        setHidden(false);
      } else {
        setLabel('');
        const interactive = e.target.closest('a, button, input, textarea, select, label');
        setHidden(Boolean(interactive));
      }
    };

    const onLeave = () => setActive(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      id="cur"
      ref={curRef}
      aria-hidden="true"
      className={`${active ? 'on' : ''}${label ? ' say' : ''}${hidden && !label ? ' off' : ''}`}
    >
      <span>{label}</span>
    </div>
  );
}
