import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, arrived: false };
}

function pad(n: number) {
  return String(n).padStart(2, '0');
}

interface CountdownWidgetProps {
  compact?: boolean;
}

export const CountdownWidget: React.FC<CountdownWidgetProps> = ({ compact = false }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(WEDDING_CONFIG.dates.muhurthamIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(WEDDING_CONFIG.dates.muhurthamIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (timeLeft.arrived) {
    return (
      <div className="countdown-widget" aria-live="polite">
        <span className="countdown-label">Today is the Auspicious Wedding Day</span>
      </div>
    );
  }

  return (
    <div
      className={compact ? '' : 'countdown-widget'}
      style={
        compact
          ? {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: '10px 14px',
              borderRadius: 12,
              background: 'rgba(16, 4, 14, 0.5)',
              border: '1px solid rgba(234, 170, 0, 0.3)',
              marginBottom: 12,
            }
          : undefined
      }
      aria-label="Countdown to the Wedding Muhurtham"
    >
      <div className="countdown-label">
        Muhurtham
        <br />
        In
      </div>
      <div className="countdown-units">
        <div className="countdown-unit">
          <span className="countdown-value">{timeLeft.days}</span>
          <span className="countdown-name">Days</span>
        </div>
        <div className="countdown-unit">
          <span className="countdown-value">{pad(timeLeft.hours)}</span>
          <span className="countdown-name">Hrs</span>
        </div>
        <div className="countdown-unit">
          <span className="countdown-value">{pad(timeLeft.minutes)}</span>
          <span className="countdown-name">Min</span>
        </div>
        <div className="countdown-unit">
          <span className="countdown-value">{pad(timeLeft.seconds)}</span>
          <span className="countdown-name">Sec</span>
        </div>
      </div>
    </div>
  );
};
