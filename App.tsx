import React, { useState, useCallback, useRef, useEffect } from 'react';
import { TimerDisplay } from './components/TimerDisplay';
import { Controls } from './components/Controls';
import { SettingsPanel } from './components/SettingsPanel';
import { SettingsIcon } from './components/icons/SettingsIcon';
import { useTimer } from './hooks/useTimer';
import type { Settings } from './types';
import { FONT_OPTIONS, COLOR_OPTIONS, SOUND_OPTIONS, DEFAULT_SETTINGS } from './constants';
import { TimerProgressCircle } from './components/TimerProgressCircle';

// Helper function to darken a hex color.
const darkenColor = (hex: string, percent: number): string => {
  let color = hex.startsWith('#') ? hex.slice(1) : hex;

  if (color.length === 3) {
    color = color.split('').map(c => c + c).join('');
  }

  const r = parseInt(color.substring(0, 2), 16);
  const g = parseInt(color.substring(2, 4), 16);
  const b = parseInt(color.substring(4, 6), 16);

  const factor = 1 - percent / 100;

  const newR = Math.max(0, Math.floor(r * factor));
  const newG = Math.max(0, Math.floor(g * factor));
  const newB = Math.max(0, Math.floor(b * factor));

  const toHex = (c: number) => ('0' + c.toString(16)).slice(-2);

  return `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;
};


const App: React.FC = () => {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const playSound = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(error => console.error("Error playing sound:", error));
    }
  }, []);
  
  const { 
    secondsLeft, 
    isActive, 
    mode, 
    toggleTimer, 
    resetTimer, 
    skipMode 
  } = useTimer(settings.workMinutes, settings.breakMinutes, playSound);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = settings.sound;
    }
  }, [settings.sound]);

  const fontClass = FONT_OPTIONS.find(f => f.name === settings.font)?.css || 'font-sans';
  
  const darkerColor = darkenColor(settings.color, 40);
  const backgroundStyle = {
    background: `linear-gradient(to bottom, ${darkerColor}, ${settings.color})`,
  };
  
  const totalSeconds = mode === 'work' ? settings.workMinutes * 60 : settings.breakMinutes * 60;

  return (
    <main 
      className="w-full min-h-screen flex items-center justify-center transition-all duration-500 font-sans"
      style={backgroundStyle}
    >
      <div className="relative w-full max-w-md h-screen sm:h-[800px] sm:max-h-[90vh] bg-black bg-opacity-20 backdrop-blur-md rounded-none sm:rounded-3xl shadow-2xl text-white flex flex-col p-8 overflow-hidden">
        <header className="flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wider">Study Room</h1>
          <button onClick={() => setIsSettingsOpen(true)} className="p-2 rounded-full hover:bg-white/20 transition-colors">
            <SettingsIcon />
          </button>
        </header>

        <div className="flex-grow flex flex-col items-center justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center mb-8">
            <div className="absolute inset-0">
                <TimerProgressCircle
                    secondsLeft={secondsLeft}
                    totalSeconds={totalSeconds}
                />
            </div>
            <div 
              className="absolute inset-2 border-4 border-white/30 rounded-full animate-pulse"
              style={{ animationDuration: '3s' }}
            ></div>
            <TimerDisplay key={secondsLeft} secondsLeft={secondsLeft} fontClass={fontClass} />
          </div>
          <p className="mb-8 text-2xl font-semibold tracking-widest uppercase bg-white/10 px-6 py-2 rounded-full">
            {mode === 'work' ? 'Work' : 'Break'}
          </p>
          <Controls 
            isActive={isActive}
            mode={mode}
            toggleTimer={toggleTimer}
            resetTimer={resetTimer}
            skipMode={skipMode}
          />
        </div>
      </div>
      <audio ref={audioRef} preload="auto" />
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        setSettings={setSettings}
      />
    </main>
  );
};

export default App;