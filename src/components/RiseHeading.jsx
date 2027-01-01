import { useEffect, useRef, useState } from 'react';

export default function RiseHeading({ as: Tag = 'h2', text, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <Tag ref={ref} className={`rise${visible ? ' in' : ''} ${className}`.trim()}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="w" style={{ '--i': idx }}>
          <span>{word}</span>
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
