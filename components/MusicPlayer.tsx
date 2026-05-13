'use client';

import { useEffect, useRef, useState } from 'react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio('/music/music.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    // Try to play automatically
    const attemptPlay = () => {
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((error) => {
          console.log("Autoplay prevented. Click anywhere to play music.");
        });
      }
    };

    // Attempt autoplay
    attemptPlay();

    // Also try on any user interaction
    const handleUserInteraction = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      }
    };

    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('touchstart', handleUserInteraction);

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <button
      onClick={toggleMusic}
      className="fixed bottom-4 left-4 md:bottom-8 md:left-8 z-20 bg-white/20 backdrop-blur-md rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center hover:bg-white/30 hover:scale-105 transition-all duration-300 text-white text-xl md:text-2xl shadow-lg active:scale-95"
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      {isPlaying ? '🎵' : '🔇'}
    </button>
  );
}