'use client';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

const letterLines = [
  "Happy Mother's day Mommy,",
  "You are the best mommmy forever and I love you so much.",
  "You deserve all the love and happiness in the world.",
  "Every moment with you feels like my favorite movie scene,",
  "and I wouldn't trade our season together for anything in the world.",
  "You're my late-night comfort show and my greatest adventure.",
  "Here's to a million more episodes.",
  "Love you endlessly, always."
];

export function LoveLetterSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <div id="love-letter-section" className="w-full px-6 md:px-16 lg:px-24 py-20 flex justify-center">
      <motion.div
        ref={containerRef}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="w-full max-w-3xl bg-white shadow-[0_30px_60px_rgba(231,84,128,0.1)] rounded-3xl p-10 md:p-16 border border-white/60 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </div>

        <h3 className="text-sm uppercase tracking-[0.3em] text-herflix-pink font-bold text-center mb-10 relative z-10">A Note For You</h3>
        
        <div className="space-y-6 text-center font-clash text-lg md:text-2xl text-herflix-dark/80 leading-relaxed font-medium relative z-10">
          {letterLines.map((line, idx) => (
             <motion.p
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
               transition={{ delay: 0.5 + (idx * 0.4), duration: 1.2, ease: "easeOut" }}
             >
               {line}
             </motion.p>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
