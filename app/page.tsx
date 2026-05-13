'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect, useRef } from 'react';
import MessagePanel from '@/components/MessagePanel';

const RomanticScene = dynamic(() => import('@/components/RomanticScene'), {
  ssr: false,
  loading: () => <FastLoadingScreen />,
});

function FastLoadingScreen() {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 20;
      });
    }, 80);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-purple-900 to-pink-900 z-50">
      <div className="text-center px-4">
        <div className="text-5xl md:text-6xl mb-4 animate-bounce">❤️</div>
        <div className="text-white text-lg md:text-xl mb-3 font-bold">Loading your surprise...</div>
        <div className="w-48 md:w-64 h-1.5 bg-white/20 rounded-full overflow-hidden mx-auto">
          <div 
            className="h-full bg-gradient-to-r from-pink-500 to-orange-500 transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-pink-200 mt-2 text-xs md:text-sm">{progress}%</div>
      </div>
    </div>
  );
}

export default function Home() {
  const [showMessage, setShowMessage] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // YOUR IMAGES WITH CORRECT PATHS
  const centerPhoto = "/images/main.jpg";
  
  const polaroids = [
    { url: "/images/first.jpg", message: "Our first date 💕" },
    { url: "/images/smile.jpg", message: "You make me smile 😊" },
    { url: "/images/moment.jpg", message: "Beautiful moments ✨" },
    { url: "/images/fav.jpg", message: "My favorite person ❤️" },
    { url: "/images/always.jpg", message: "Love you always 🥰" },
    { url: "/images/love.jpg", message: "Perfect together 💑" },
  ];
  
  // Initialize audio
  useEffect(() => {
    // Create audio element
    audioRef.current = new Audio('/music/music.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;
    
    // Autoplay attempt (will be blocked by browser, but we'll try)
    const playAudio = () => {
      if (audioRef.current && !isMusicPlaying) {
        audioRef.current.play().then(() => {
          setIsMusicPlaying(true);
        }).catch((error) => {
          console.log("Autoplay prevented. User interaction needed.");
        });
      }
      // Remove listeners after first interaction
      document.removeEventListener('click', playAudio);
      document.removeEventListener('touchstart', playAudio);
    };
    
    // Wait for user interaction to play audio (browsers require this)
    document.addEventListener('click', playAudio);
    document.addEventListener('touchstart', playAudio);
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      document.removeEventListener('click', playAudio);
      document.removeEventListener('touchstart', playAudio);
    };
  }, []);
  
  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      } else {
        audioRef.current.play();
        setIsMusicPlaying(true);
      }
    }
  };
  
  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 500);
    return () => clearTimeout(timer);
  }, []);
  
  if (!isReady) {
    return <FastLoadingScreen />;
  }
  
  return (
    <>
      <RomanticScene 
        centerPhoto={centerPhoto}
        polaroids={polaroids}
      />
      
      {showMessage && <MessagePanel onClose={() => setShowMessage(false)} />}
      
      {/* Music Control Button */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-4 left-4 md:bottom-8 md:left-8 z-20 bg-white/20 backdrop-blur-md rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center hover:bg-white/30 hover:scale-105 transition-all duration-300 text-white text-xl md:text-2xl shadow-lg active:scale-95"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        {isMusicPlaying ? '🎵' : '🔇'}
      </button>
      
      {/* Voice Message Button */}
      <button
        onClick={() => {
          const msg = new SpeechSynthesisUtterance("I love you my baby! Happy 3rd monthsary!");
          msg.rate = 0.9;
          msg.pitch = 1.1;
          window.speechSynthesis.speak(msg);
        }}
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-20 bg-white/20 backdrop-blur-md rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center hover:bg-white/30 hover:scale-105 transition-all duration-300 text-white text-xl md:text-2xl shadow-lg active:scale-95"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        ❤️
      </button>
      
      {/* Sweet Quote */}
      <div className="absolute bottom-4 left-0 right-0 text-center z-20 pointer-events-none px-4">
        <p className="text-white/70 text-xs md:text-sm" style={{ fontFamily: 'cursive' }}>
          Every day with you feels like a fairytale ❤️
        </p>
      </div>
    </>
  );
}