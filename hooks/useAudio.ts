import { useState, useEffect, useRef } from 'react';

interface UseAudioProps {
  url: string;
  loop?: boolean;
  volume?: number;
}

export const useAudio = ({ url, loop = true, volume = 0.5 }: UseAudioProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio(url);
      audioRef.current.loop = loop;
      audioRef.current.volume = volume;

      const handleCanPlay = () => {
        setIsLoaded(true);
      };

      audioRef.current.addEventListener('canplaythrough', handleCanPlay);

      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.removeEventListener('canplaythrough', handleCanPlay);
        }
      };
    }
  }, [url, loop, volume]);

  const play = () => {
    if (audioRef.current && isLoaded) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggle = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  return { isPlaying, isLoaded, play, pause, toggle };
};