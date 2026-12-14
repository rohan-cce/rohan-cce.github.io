import { useEffect, useState } from 'react';

const RAW_README_URL = 'https://raw.githubusercontent.com/rohan-cce/productivity-hub/main/README.md';
const FALLBACK_DAYS = 1388;

export function useLiveStreak() {
  const [days, setDays] = useState<number>(FALLBACK_DAYS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchStreak() {
      try {
        const res = await fetch(RAW_README_URL, {
          signal: controller.signal,
          cache: 'no-cache',
        });
        if (!res.ok) return;
        const text = await res.text();
        const match = text.match(/Learning Progress Till Now\s*->\s*(\d+)\s*days/i);
        if (match) {
          const parsed = Number.parseInt(match[1], 10);
          if (!Number.isNaN(parsed) && parsed > 0) {
            setDays(parsed);
            setIsLive(true);
          }
        }
      } catch {
        // Keep fallback if offline or aborted
      }
    }

    fetchStreak();
    return () => controller.abort();
  }, []);

  return {
    days,
    formattedDays: `${days.toLocaleString('en-US')}+ Days`,
    formattedLower: `${days.toLocaleString('en-US')}+ days`,
    isLive,
  };
}

