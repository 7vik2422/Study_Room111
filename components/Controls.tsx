
import React from 'react';
import { PlayIcon } from './icons/PlayIcon';
import { PauseIcon } from './icons/PauseIcon';
import { ResetIcon } from './icons/ResetIcon';
import { SkipIcon } from './icons/SkipIcon';
import type { TimerMode } from '../types';

interface ControlsProps {
  isActive: boolean;
  mode: TimerMode;
  toggleTimer: () => void;
  resetTimer: () => void;
  skipMode: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ isActive, mode, toggleTimer, resetTimer, skipMode }) => {
  return (
    <div className="flex items-center space-x-6">
      <button 
        onClick={resetTimer} 
        className="p-4 rounded-full bg-white/10 hover:bg-white/20 transition-transform duration-200 ease-in-out transform hover:scale-110"
        aria-label="Reset Timer"
      >
        <ResetIcon />
      </button>
      
      <button 
        onClick={toggleTimer} 
        className="w-24 h-24 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-lg transition-transform duration-200 ease-in-out transform hover:scale-110"
        aria-label={isActive ? "Pause Timer" : "Start Timer"}
      >
        {isActive ? <PauseIcon /> : <PlayIcon />}
      </button>
      
      <button 
        onClick={skipMode} 
        className="p-4 rounded-full bg-white/10 hover:bg-white/20 transition-transform duration-200 ease-in-out transform hover:scale-110"
        aria-label={mode === 'work' ? "Skip to Break" : "Skip to Work"}
      >
        <SkipIcon />
      </button>
    </div>
  );
};
