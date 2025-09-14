import { useState, useEffect, useCallback } from 'react';
import type { TimerMode } from '../types';

export const useTimer = (workMinutes: number, breakMinutes: number, onTimerEnd: () => void) => {
  const [mode, setMode] = useState<TimerMode>('work');
  const [isActive, setIsActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(workMinutes * 60);

  useEffect(() => {
    // This effect syncs the timer duration with the settings (work/break minutes, mode).
    // It only applies the new duration if the timer is not currently active.
    // Crucially, `isActive` is NOT in the dependency array. This prevents this
    // effect from running when the timer is paused (i.e., when `isActive` changes
    // from true to false), which fixes a bug where pausing would reset the timer.
    if (!isActive) {
      setSecondsLeft(mode === 'work' ? workMinutes * 60 : breakMinutes * 60);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workMinutes, breakMinutes, mode]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(prev => prev - 1);
      }, 1000);
    } else if (isActive && secondsLeft === 0) {
      // When timer hits 0, play sound, switch mode, and reset seconds for the new mode.
      onTimerEnd();
      const newMode: TimerMode = mode === 'work' ? 'break' : 'work';
      setMode(newMode);
      setSecondsLeft(newMode === 'work' ? workMinutes * 60 : breakMinutes * 60);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, secondsLeft, onTimerEnd, mode, workMinutes, breakMinutes]);

  const toggleTimer = useCallback(() => {
    setIsActive(prev => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setSecondsLeft(mode === 'work' ? workMinutes * 60 : breakMinutes * 60);
  }, [mode, workMinutes, breakMinutes]);

  const skipMode = useCallback(() => {
    const newMode: TimerMode = mode === 'work' ? 'break' : 'work';
    setMode(newMode);
    // Setting isActive to false will trigger the other useEffect to reset the timer.
    setIsActive(false);
  }, [mode]);
  
  return { secondsLeft, isActive, mode, toggleTimer, resetTimer, skipMode };
};