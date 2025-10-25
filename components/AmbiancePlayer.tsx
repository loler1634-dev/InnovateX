
import React, { useState, useRef, useEffect } from 'react';
import { AMBIENT_SOUNDS } from '../constants';
import type { Sound } from '../types';

const AmbiancePlayer: React.FC = () => {
  const [activeSound, setActiveSound] = useState<Sound | null>(null);
  // NOTE: In a real app, audio URLs would be here. We are mocking playback.
  // const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleSound = (sound: Sound) => {
    if (activeSound?.id === sound.id) {
      // Stop playing
      setActiveSound(null);
      // if (audioRef.current) {
      //   audioRef.current.pause();
      // }
    } else {
      // Start new sound
      setActiveSound(sound);
      // if (audioRef.current) {
      //   audioRef.current.pause();
      // }
      // const newAudio = new Audio(`/sounds/${sound.id}.mp3`); // Placeholder path
      // newAudio.loop = true;
      // newAudio.play();
      // audioRef.current = newAudio;
    }
  };
  
  // Clean up audio on component unmount
  useEffect(() => {
    return () => {
      // if (audioRef.current) {
      //   audioRef.current.pause();
      // }
    };
  }, []);

  return (
    <div className="bg-gray-800/50 rounded-xl p-6 shadow-lg border border-gray-700/50">
      <h2 className="text-xl font-bold mb-4 text-purple-300">Ambiance</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {AMBIENT_SOUNDS.map(sound => (
          <button
            key={sound.id}
            onClick={() => toggleSound(sound)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg transition-all duration-300 transform hover:scale-105 ${
              activeSound?.id === sound.id
                ? 'bg-purple-500 text-white ring-2 ring-purple-400'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            <span className="text-3xl mb-2">{sound.icon}</span>
            <span className="text-sm font-semibold">{sound.name}</span>
          </button>
        ))}
      </div>
      {activeSound && (
        <p className="text-center mt-4 text-sm text-gray-400 animate-pulse">
            Playing: {activeSound.name}
        </p>
      )}
    </div>
  );
};

export default AmbiancePlayer;
