'use client';
import { motion } from 'motion/react';
import { useEffect } from 'react';

export function IntroSequence({ onComplete }: { onComplete: () => void }) {
  // Auto-skip after animation finishes
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 5500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-[#000] flex flex-col items-center justify-center z-50 overflow-hidden"
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      <motion.div
        initial={{ left: '-100vw', opacity: 0 }}
        animate={{ left: '100vw', opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, ease: 'easeInOut' }}
        className="absolute top-1/2 -translate-y-1/2 h-[2px] w-full bg-white shadow-[0_0_30px_10px_rgba(255,143,177,0.8)] z-10"
      />
      
      <motion.h1
        initial={{ scale: 0.8, opacity: 0, filter: 'blur(15px)' }}
        animate={{ scale: [0.8, 1.05, 1], opacity: 1, filter: 'blur(0px)' }}
        transition={{ delay: 1.2, duration: 3, ease: 'easeOut' }}
        className="text-herflix-pink font-clash text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter drop-shadow-[0_0_40px_rgba(231,84,128,0.6)] relative z-20"
      >
        HERFLIX
      </motion.h1>

      <button 
        onClick={onComplete}
        className="absolute bottom-10 right-8 md:right-12 text-white/40 hover:text-white/80 transition-colors z-50 text-xs md:text-sm tracking-widest uppercase font-mono"
      >
        Skip Intro
      </button>
    </motion.div>
  );
}
