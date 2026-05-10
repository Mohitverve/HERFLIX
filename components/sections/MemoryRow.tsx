'use client';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export interface MemoryCard {
  id: string;
  title: string;
  image: string;
  match?: string;
  duration?: string;
  description?: string;
}

interface MemoryRowProps {
  title: string;
  items: MemoryCard[];
}

function MemoryModal({ selected, onClose }: { selected: MemoryCard; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return createPortal(
    <AnimatePresence>
      <motion.div
        key="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          key="modal-card"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-herflix-primary rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl"
        >
          {/* Image */}
          <div className="relative aspect-[16/9] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-herflix-primary to-transparent" />
          </div>

          {/* Text content */}
          <div className="px-6 pb-8 pt-2 space-y-3 relative">
            <button
              onClick={onClose}
              className="absolute top-2 right-4 text-herflix-dark/60 hover:text-herflix-dark transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2 text-herflix-rose font-bold text-xs tracking-widest uppercase">
              <span className="w-1 h-4 bg-herflix-pink rounded-full inline-block" />
              Memory
            </div>
            <h2 className="text-2xl md:text-3xl font-clash font-extrabold text-herflix-dark leading-tight">
              {selected.title}
            </h2>
            <div className="flex items-center gap-3 text-xs font-medium text-herflix-gray">
              {selected.match && <span className="text-green-600 font-bold">{selected.match}</span>}
              {selected.duration && <span>{selected.duration}</span>}
            </div>
            {selected.description && (
              <p className="text-herflix-dark/75 text-base md:text-lg leading-relaxed font-medium">
                {selected.description}
              </p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

export function MemoryRow({ title, items }: MemoryRowProps) {
  const [selected, setSelected] = useState<MemoryCard | null>(null);

  return (
    <>
      <div className="w-full px-6 md:px-16 lg:px-24">
        <h3 className="text-xl md:text-2xl font-clash font-bold text-herflix-dark mb-4">
          {title}
        </h3>

        {/* Cards — fixed 4, grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-2">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -8 }}
              onClick={() => setSelected(item)}
              className="relative aspect-[16/9] rounded-xl filter drop-shadow-md overflow-visible group cursor-pointer"
            >
              <div className="w-full h-full rounded-xl overflow-hidden glass-card relative bg-white/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="text-white font-clash font-bold text-lg leading-tight mb-1">{item.title}</span>
                  <div className="flex items-center gap-2 text-xs font-medium">
                    {item.match && <span className="text-green-400 drop-shadow">{item.match}</span>}
                    {item.duration && <span className="text-white/90 drop-shadow">{item.duration}</span>}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selected && <MemoryModal selected={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
