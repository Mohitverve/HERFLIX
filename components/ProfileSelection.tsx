'use client';
import { motion } from 'motion/react';
import Image from 'next/image';

const PROFILES = [
  { id: 1, name: 'Love of My Life', seed: 'love' },
  { id: 2, name: 'Drama Queen', seed: 'drama' },
  { id: 3, name: 'Cutie', seed: 'cutie' },
  { id: 4, name: 'Princess', seed: 'princess' },
];

export function ProfileSelection({ onSelect }: { onSelect: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.2, filter: 'blur(20px)' }}
      transition={{ duration: 1 }}
      className="fixed inset-0 bg-[#0a0a0a] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#3a1020] to-[#050505] flex flex-col items-center justify-center z-40"
    >
      <motion.h2 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-white text-3xl md:text-5xl font-clash font-medium mb-12 tracking-wide text-center"
      >
        Who's Watching?
      </motion.h2>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex flex-wrap justify-center gap-6 md:gap-10 px-4 max-w-4xl"
      >
        {PROFILES.map((profile) => (
          <motion.button
            key={profile.id}
            onClick={onSelect}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="group flex flex-col items-center gap-4"
          >
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl overflow-hidden glass-card transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(255,143,177,0.4)] group-hover:border-herflix-pink/50">
              <Image
                src={`https://picsum.photos/seed/${profile.seed}/200/200`}
                alt={profile.name}
                width={200}
                height={200}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-white/70 group-hover:text-white transition-colors text-lg font-medium font-clash tracking-wide">
              {profile.name}
            </span>
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}
