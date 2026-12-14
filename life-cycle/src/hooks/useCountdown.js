import { useEffect, useState } from 'react';
import { NFO_DATES } from '../data/fundData';

function pad(n) {
  return String(n).padStart(2, '0');
}

function computeCountdown() {
  const now = new Date();
  const open = new Date(NFO_DATES.openIso);
  const close = new Date(NFO_DATES.closeIso);

  let target = now;
  let label = 'NFO HAS CLOSED';

  if (now < open) {
    target = open;
    label = 'NFO OPENS IN';
  } else if (now < close) {
    target = close;
    label = 'NFO CLOSES IN';
  }

  const diff = Math.max(target.getTime() - now.getTime(), 0);
  return {
    label,
    days: pad(Math.floor(diff / 864e5)),
    hours: pad(Math.floor(diff / 36e5) % 24),
    minutes: pad(Math.floor(diff / 6e4) % 60),
    seconds: pad(Math.floor(diff / 1e3) % 60),
  };
}

export function useCountdown() {
  const [countdown, setCountdown] = useState(computeCountdown);

  useEffect(() => {
    const id = setInterval(() => setCountdown(computeCountdown()), 1000);
    return () => clearInterval(id);
  }, []);

  return countdown;
}
