"use client";

import { useState, useEffect } from 'react';

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function calculateTimeLeft(launchDate: Date): TimeLeft | null {
  const difference = +launchDate - +new Date();
  
  if (difference <= 0) {
    return null;
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

const TimeValue = ({ value, label }: { value: number, label: string }) => (
  <div className="flex flex-col items-center">
    <span className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold text-primary">
      {String(value).padStart(2, '0')}
    </span>
    <span className="text-xs sm:text-sm text-muted-foreground uppercase tracking-widest">{label}</span>
  </div>
);

export default function CountdownTimer({ launchDate }: { launchDate: Date }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => calculateTimeLeft(launchDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(launchDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  if (!timeLeft) {
    return (
      <div className="text-center">
        <h3 className="font-headline text-3xl font-bold text-primary">We've Launched!</h3>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4">
      <TimeValue value={timeLeft.days} label="Days" />
      <TimeValue value={timeLeft.hours} label="Hours" />
      <TimeValue value={timeLeft.minutes} label="Minutes" />
      <TimeValue value={timeLeft.seconds} label="Seconds" />
    </div>
  );
}
