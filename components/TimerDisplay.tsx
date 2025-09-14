import React from 'react';

interface TimerDisplayProps {
  secondsLeft: number;
  fontClass: string;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({ secondsLeft, fontClass }) => {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return (
    <div className={`text-6xl sm:text-8xl tracking-widest ${fontClass} animate-tick`}>
      {formattedTime}
    </div>
  );
};
