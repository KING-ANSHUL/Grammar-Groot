import React from 'react';

interface TimeProgressBarProps {
  currentTime: number;
  maxTime: number;
}

export const TimeProgressBar: React.FC<TimeProgressBarProps> = ({ currentTime, maxTime }) => {
  const progress = Math.max(0, (currentTime / maxTime) * 100);
  const minutes = Math.floor(currentTime / 60);
  const seconds = currentTime % 60;
  const timeString = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

  return (
    <div className="w-full flex items-center gap-4">
      <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden border-2 border-slate-500">
        <div 
          className="bg-yellow-400 h-full rounded-full transition-all duration-500 ease-linear" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="text-xl font-bold text-yellow-400" style={{minWidth: '60px'}}>
        {timeString}
      </div>
    </div>
  );
};
