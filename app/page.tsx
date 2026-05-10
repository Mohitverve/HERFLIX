'use client';
import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { IntroSequence } from '@/components/IntroSequence';
import { ProfileSelection } from '@/components/ProfileSelection';
import { MainApp } from '@/components/MainApp';

export default function Home() {
  const [stage, setStage] = useState<'intro' | 'profiles' | 'main'>('intro');

  return (
    <div className="bg-black min-h-screen">
      <AnimatePresence mode="wait">
        {stage === 'intro' && <IntroSequence key="intro" onComplete={() => setStage('profiles')} />}
        {stage === 'profiles' && <ProfileSelection key="profiles" onSelect={() => setStage('main')} />}
        {stage === 'main' && <MainApp key="main" />}
      </AnimatePresence>
    </div>
  );
}
