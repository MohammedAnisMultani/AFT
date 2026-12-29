import { useEffect, useState } from 'react';

// Time remaining until Sunday midnight
function getTimeLeft() {
  const now = new Date();
  const end = new Date(now);
  end.setDate(now.getDate() + ((7 - now.getDay()) % 7));
  end.setHours(24, 0, 0, 0);

  const total = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));

  return {
    Days: Math.floor(total / 86400),
    Hours: Math.floor((total % 86400) / 3600),
    Mins: Math.floor((total % 3600) / 60),
    Secs: total % 60,
  };
}

export function useCountdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}