'use client';

import { useState, useEffect } from 'react';

interface MessagePanelProps {
  onClose: () => void;
}

export default function MessagePanel({ onClose }: MessagePanelProps) {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);
  
  if (!isVisible) return null;
  
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none px-4">
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 md:p-6 max-w-sm w-full mx-4 pointer-events-auto animate-fade-in-up">
        <h2 className="text-lg md:text-xl font-bold mb-3 text-center" style={{ fontFamily: 'cursive', color: '#ff6b9d' }}>
          To My Love 💕
        </h2>
        <div className="space-y-2 text-gray-200 max-h-80 overflow-y-auto text-xs md:text-sm">
          <p>Happy 3rd Monthsary, my Darling! 🎉</p>
          <p>These past 3 months with you have been the happiest days of my life.</p>
          <p>You make my world brighter and my heart fuller every single day.</p>
          <p>Thank you for being the amazing person you are.</p>
          <p className="text-center mt-3 text-pink-400">Love you always,</p>
          <p className="text-center font-bold text-sm md:text-base" style={{ fontFamily: 'cursive' }}>Imong Langga ❤️</p>
        </div>
        <button
          onClick={onClose}
          className="mt-4 w-full bg-gradient-to-r from-pink-500 to-orange-500 text-white py-2 rounded-xl hover:shadow-lg transition-all duration-300 text-sm font-semibold active:scale-95"
        >
          Close & Explore ✨
        </button>
      </div>
    </div>
  );
}