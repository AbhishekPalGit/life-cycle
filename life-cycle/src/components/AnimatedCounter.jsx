import { useEffect, useState } from 'react';

export function AnimatedCounter({ to, decimals = 0, active }) {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!active) return undefined;

    let frameId;
    let start = null;

    const tick = (timestamp) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / 1400, 1);
      setDisplay((to * progress).toFixed(decimals));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, to, decimals]);

  return <span>{display}</span>;
}
