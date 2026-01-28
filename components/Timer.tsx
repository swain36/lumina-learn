
import React, { useState, useEffect, useCallback } from 'react';
import { THEMES } from '../constants';
import { ThemeMode } from '../types';

interface TimerProps {
  theme: ThemeMode;
}

const Timer: React.FC<TimerProps> = ({ theme }) => {
  const t = THEMES[theme];
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setMinutes(mode === 'focus' ? 25 : 5);
    setSeconds(0);
  }, [mode]);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          setIsActive(false);
          const nextMode = mode === 'focus' ? 'break' : 'focus';
          setMode(nextMode);
          alert(`Time's up! Starting ${nextMode} session.`);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, minutes, seconds, mode]);

  useEffect(() => {
    resetTimer();
  }, [mode, resetTimer]);

  return (
    <div className={`p-6 rounded-2xl ${t.card} border ${t.border} transition-colors`}>
      <div className="flex justify-between items-center mb-6">
        <h3 className={`font-bold ${t.text}`}>Focus Timer</h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setMode('focus')}
            className={`text-xs px-3 py-1 rounded-full transition-all ${mode === 'focus' ? t.primary + ' text-white' : t.secondary}`}
          >
            Focus
          </button>
          <button 
            onClick={() => setMode('break')}
            className={`text-xs px-3 py-1 rounded-full transition-all ${mode === 'break' ? t.primary + ' text-white' : t.secondary}`}
          >
            Break
          </button>
        </div>
      </div>

      <div className={`text-6xl font-black text-center mb-8 ${t.text}`}>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={toggleTimer}
          className={`py-3 rounded-xl font-bold text-white transition-all transform active:scale-95 ${isActive ? 'bg-red-500 hover:bg-red-600' : t.primary}`}
        >
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={resetTimer}
          className={`py-3 rounded-xl font-bold border ${t.border} ${t.text} hover:bg-slate-100 dark:hover:bg-slate-700 transition-all`}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Timer;
