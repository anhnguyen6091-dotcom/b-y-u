import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  BokehBackground,
  ChristmasStringLights,
  SantaReindeerFlight,
} from './components/Atmosphere';
import { CanvasEffects } from './components/CanvasEffects';
import { FloatingHeartsParallax } from './components/FloatingHeartsParallax';
import { HeroSection } from './components/HeroSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { MemoriesSection } from './components/MemoriesSection';
import { MusicPlayer } from './components/MusicPlayer';
import { SurpriseSection } from './components/SurpriseSection';
import { giftConfig } from './data/giftConfig';

export function App() {
  const [effectsEnabled, setEffectsEnabled] = useState(true);

  return (
    <MotionConfig reducedMotion={effectsEnabled ? 'user' : 'always'}>
      <div
        className={`relative min-h-screen overflow-x-hidden${effectsEnabled ? '' : ' effects-disabled'}`}
      >
        {/* Ambient Romantic Atmosphere */}
        <BokehBackground enabled={effectsEnabled} />
        <FloatingHeartsParallax enabled={effectsEnabled} />
        <CanvasEffects enabled={effectsEnabled} />
        <ChristmasStringLights enabled={effectsEnabled} />
        <SantaReindeerFlight enabled={effectsEnabled} />

        {/* Main Content */}
        <main className="relative z-20">
          <HeroSection />
          <LoveLetterSection />
          <MemoriesSection />
          <SurpriseSection effectsEnabled={effectsEnabled} />
        </main>

        {/* Footer */}
        <footer className="relative z-20 border-t border-rose-200/10 py-8 text-center text-xs text-rose-200/65 sm:text-sm">
          <p className="px-4">{giftConfig.footerNote}</p>
        </footer>

        {/* Music Player */}
        <MusicPlayer
          effectsEnabled={effectsEnabled}
          onToggleEffects={() => setEffectsEnabled((enabled) => !enabled)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
