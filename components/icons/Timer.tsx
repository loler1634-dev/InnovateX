
import React, { useState, useEffect, useCallback, useRef } from 'react';
import PlayIcon from './icons/PlayIcon';
import PauseIcon from './icons/PauseIcon';
import ResetIcon from './icons/ResetIcon';

type SessionType = 'work' | 'shortBreak' | 'longBreak';

const SESSION_TIMES = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

const Timer: React.FC = () => {
  const [sessionType, setSessionType] = useState<SessionType>('work');
  const [time, setTime] = useState(SESSION_TIMES[sessionType]);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const startTimer = useCallback(() => {
    if (intervalRef.current !== null) return;
    setIsActive(true);
    intervalRef.current = window.setInterval(() => {
      setTime(prevTime => {
        if (prevTime > 0) return prevTime - 1;
        
        // When time is up
        setIsActive(false);
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        new Notification(`Time for your ${sessionType === 'work' ? 'break' : 'work'}!`);
        return 0;
      });
    }, 1000);
  }, [sessionType]);

  const pauseTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsActive(false);
    }
  }, []);

  const resetTimer = useCallback(() => {
    pauseTimer();
    setTime(SESSION_TIMES[sessionType]);
  }, [pauseTimer, sessionType]);

  const switchSession = (type: SessionType) => {
    pauseTimer();
    setSessionType(type);
    setTime(SESSION_TIMES[type]);
  };

  useEffect(() => {
    if (Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (1 - time / SESSION_TIMES[sessionType]) * 100;
  
  const getSessionName = (type: SessionType) => {
      switch(type) {
          case 'work': return 'Pomodoro';
          case 'shortBreak': return 'Short Break';
          case 'longBreak': return 'Long Break';
      }
  }

  return (
    <div className="bg-gray-800/50 rounded-xl p-6 shadow-lg border border-gray-700/50 flex flex-col items-center">
      <div className="flex space-x-2 mb-6">
        {(['work', 'shortBreak', 'longBreak'] as SessionType[]).map(type => (
          <button
            key={type}
            onClick={() => switchSession(type)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${sessionType === type ? 'bg-cyan-500 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
          >
            {getSessionName(type)}
          </button>
        ))}
      </div>

      <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center mb-6">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle className="text-gray-700" strokeWidth="7" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
          <circle
            className="text-cyan-400"
            strokeWidth="7"
            strokeDasharray="283"
            strokeDashoffset={283 - (progress / 100) * 283}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="45"
            cx="50"
            cy="50"
            style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 1s linear' }}
          />
        </svg>
        <span className="absolute text-4xl sm:text-5xl font-bold tracking-wider">{formatTime(time)}</span>
      </div>

      <div className="flex space-x-4">
        <button onClick={!isActive ? startTimer : pauseTimer} className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center text-white hover:bg-cyan-600 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400">
          {!isActive ? <PlayIcon /> : <PauseIcon />}
        </button>
        <button onClick={resetTimer} className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500">
          <ResetIcon />
        </button>
      </div>
    </div>
  );
};

export default Timer;
