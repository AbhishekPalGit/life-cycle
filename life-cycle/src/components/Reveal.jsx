import { useEffect, useRef, useState } from 'react';

export function Reveal({ children, className = '', onVisible }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (onVisible) onVisible();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [onVisible]);

  return (
    <div ref={ref} className={`wrap reveal ${visible ? 'in' : ''} ${className}`.trim()}>
      {typeof children === 'function' ? children(visible) : children}
    </div>
  );
}
