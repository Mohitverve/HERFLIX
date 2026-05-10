'use client';

import { motion } from 'motion/react';
import { HeroSection } from '@/components/sections/HeroSection';
import { MemoryRow } from '@/components/sections/MemoryRow';
import { LoveLetterSection } from '@/components/sections/LoveLetterSection';
import { EndingSection } from '@/components/sections/EndingSection';

const continueWatching = [
  {
    id: '1',
    title: 'My Bubu 🐣',
    image: '/images/img1.jpeg',
    match: 'Softest Ever',
    duration: '24/7',
    description: 'Happy Mother\'s Day, bubu! You\'re the warmest, squishiest, most lovable person I know. Being yours is my favourite thing. Also you smell really good and I\'m not even sorry for saying that.',
  },
  {
    id: '2',
    title: 'Mommy Mode ON 👑',
    image: '/images/img2.jpeg',
    match: 'Best Mommy',
    duration: 'Always',
    description: 'You became my mommy before you even knew it. The way you fuss over me, scold me when I don\'t eat, and then immediately give me a hug — certified mommy behaviour. Happy Mother\'s Day, my guggu mommy!',
  },
  {
    id: '3',
    title: 'Dudu Hours 🌙',
    image: '/images/img3.jpeg',
    match: 'Too Cute',
    duration: 'Every Night',
    description: 'Late nights with you = my favourite episodes. My dudu, my baby, my whole comfort person. You don\'t even know what you do to my heart. Happy Mother\'s Day, you sleepy little angel.',
  },
  {
    id: '4',
    title: 'Baby Gets Pampered 🎀',
    image: '/images/img4.jpeg',
    match: '100% Deserved',
    duration: 'Forever',
    description: 'Today is YOUR day, baby. My guggu, my bubu, my everything. You deserve all the love in the world piled up and gift-wrapped. Happy Mother\'s Day — you\'re the best thing that ever happened to me.',
  },
];

const trendingRomance = [
  {
    id: '5',
    title: 'Guggu Being Dramatic 🎭',
    image: '/images/img5.jpeg',
    match: '❤️ Trending',
    duration: 'Daily Show',
    description: 'My guggu can turn anything into a full performance and honestly I\'m always front row. The pout, the eyes, the sigh — Oscar-worthy every time. Don\'t ever change. Happy Mother\'s Day, my drama queen.',
  },
  {
    id: '6',
    title: 'Mommy\'s Smile ☀️',
    image: '/images/img6.jpeg',
    match: 'World\'s Best',
    duration: 'Infinite',
    description: 'That smile. My god, that smile. When my mommy smiles, everything is okay. I could have the worst day and one look at you and it\'s all fine. Happy Mother\'s Day — keep smiling forever please.',
  },
  {
    id: '7',
    title: 'Bubu Laughing 🤭',
    image: '/images/img7.jpeg',
    match: 'Top Tier',
    duration: 'Best Sound',
    description: 'The way my bubu laughs — unhinged, loud, contagious, perfect. I live to make you laugh. Happy Mother\'s Day to the funniest, goofiest, most wonderful person. You are my favourite chaos.',
  },
  {
    id: '8',
    title: 'Baby\'s Lil Face 🥺',
    image: '/images/img8.jpeg',
    match: 'Too Precious',
    duration: 'Rent Free',
    description: 'You live in my head rent free, baby. Your lil face, your lil expressions, the way you look when you\'re happy — I think about it all the time. Happy Mother\'s Day to my whole heart. I love you so much.',
  },
];

export function MainApp() {
  return (
    <motion.div
      key="main"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
      className="bg-herflix-primary min-h-screen w-full relative"
    >
      <HeroSection />

      <div className="relative z-10 mt-8 md:mt-12 pb-20 space-y-12 md:space-y-16">
        <MemoryRow title="Continue Watching" items={continueWatching} />
        <MemoryRow title="Trending Romance" items={trendingRomance} />
      </div>

      <LoveLetterSection />
      <EndingSection />
    </motion.div>
  );
}
