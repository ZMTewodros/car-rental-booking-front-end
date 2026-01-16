import React, { useEffect, useState } from "react";

// Hook for countdown logic
function useCountdown(expiryString) {
  const [time, setTime] = useState(() => getTimeLeft(expiryString));

  useEffect(() => {
    if (!expiryString) return;
    const interval = setInterval(() => {
      setTime(getTimeLeft(expiryString));
    }, 1000); // update every second
    return () => clearInterval(interval);
  }, [expiryString]);

  return time;
}

function getTimeLeft(expiresAt) {
  if (!expiresAt) return null;
  const expiry = new Date(expiresAt);
  if (isNaN(expiry.getTime())) return null;
  const now = new Date();
  let diff = expiry - now;
  if (diff <= 0) return null;

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { hours, minutes, seconds };
}

// Timer display component
export default function CountdownTimer({ expiresAt }) {
  const time = useCountdown(expiresAt);

  if (!expiresAt) return null;
  if (!time) return <span className="text-red-500">Expired</span>;

  return (
    <span className="text-yellow-600">
      {time.hours}h {time.minutes}m {time.seconds}s remaining
    </span>
  );
}