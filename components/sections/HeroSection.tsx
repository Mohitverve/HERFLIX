'use client';
import { motion } from 'motion/react';
import { Info } from 'lucide-react';

export function HeroSection() {
  const scrollToLetter = () => {
    document.getElementById('love-letter-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-[85vh] w-full mt-0 pt-0 overflow-hidden bg-herflix-primary">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-herflix-primary via-herflix-primary to-herflix-pink/10" />

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-herflix-primary to-transparent z-10" />

      {/* Split layout */}
      <div className="relative z-20 flex flex-col md:flex-row items-center h-full min-h-[85vh] px-6 md:px-16 lg:px-24 gap-8 md:gap-12 py-20">

        {/* LEFT — text content */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 1.2 }}
          className="flex-1 space-y-6 max-w-xl"
        >
          <div className="flex items-center gap-3 text-herflix-rose font-bold tracking-[0.2em] text-sm uppercase drop-shadow-md">
            <span className="w-1.5 h-6 bg-herflix-pink rounded-full inline-block" />
            Herflix Original
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-clash font-extrabold text-herflix-dark leading-[1.1] drop-shadow-sm">
            Now Streaming: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-herflix-rose to-herflix-pink">
              The Most Beautiful Girl Ever
            </span>
          </h2>

          <div className="flex items-center gap-4 text-sm md:text-base font-medium text-herflix-gray">
            <span className="text-green-600 font-bold">99% Match</span>
            <span>2026</span>
            <span className="border border-herflix-gray/40 px-2 py-0.5 rounded text-xs">FOREVER</span>
            <span>Romantic Comedy</span>
          </div>

          <p className="text-herflix-dark/80 text-lg md:text-xl font-medium leading-relaxed">
            An exclusive look into the most amazing seasons we've shared.
            Starring the girl who stole my heart, changing everything forever.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={scrollToLetter}
              className="flex items-center justify-center gap-2 bg-white/50 backdrop-blur-md border border-white/60 text-herflix-dark px-8 py-3 rounded-lg font-bold hover:bg-white/80 transition-all hover:scale-105 transform duration-300 shadow-sm"
            >
              <Info className="w-5 h-5" />
              Read Letter
            </button>
          </div>
        </motion.div>

        {/* RIGHT — video card */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 1.2 }}
          className="flex-[1.4] w-full"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.4)] ring-1 ring-white/20 aspect-video">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/videos/My Goddess.mp4" type="video/mp4" />
            </video>
            {/* subtle vignette */}
            <div className="absolute inset-0 rounded-2xl ring-inset ring-2 ring-white/10 pointer-events-none" />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
