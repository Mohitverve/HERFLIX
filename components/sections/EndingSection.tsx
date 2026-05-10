'use client';
import { motion } from 'motion/react';

export function EndingSection() {
  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-herflix-primary via-herflix-secondary to-herflix-pink/30 mt-10">
      
      {/* Floating particles background */}
      <div className="absolute inset-0 pointer-events-none">
         {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-white blur-[1px]"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.2 + Math.random() * 0.5
              }}
              animate={{ 
                y: [0, -100, 0], 
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0.2, 0.8, 0.2]
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
         ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 text-center px-4"
      >
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-clash font-extrabold text-herflix-dark drop-shadow-xl mb-6">
          Season 1 <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-herflix-rose to-herflix-pink leading-normal">
            Complete
          </span>
        </h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 1 }}
          className="text-2xl md:text-3xl font-medium text-herflix-dark/80 mt-6 md:mt-10 tracking-wide"
        >
          Renewed Forever <span className="inline-block animate-bounce text-herflix-rose mt-2 ml-1">❤️</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
