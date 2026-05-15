import { useEffect, useState } from 'react';

const STORAGE_KEY = 'casa_en_calma_offer_end';
const DURATION_MS = 20 * 60 * 1000; // 20 minutes

export function useCountdown() {
  const [timeLeft, setTimeLeft] = useState(20 * 60);

  useEffect(() => {
    let endTime = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
    const now = Date.now();

    if (!endTime || endTime <= now) {
      endTime = now + DURATION_MS;
      localStorage.setItem(STORAGE_KEY, String(endTime));
    }

    const tick = () => {
      const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
      setTimeLeft(remaining);
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}