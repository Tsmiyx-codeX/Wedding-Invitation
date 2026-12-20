/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AudioFloatingButton } from './components/AudioFloatingButton';
import { ClosingFooter } from './components/ClosingFooter';
import { CountdownSection } from './components/CountdownSection';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { HeroArch } from './components/HeroArch';
import { InvitationCard } from './components/InvitationCard';
import { ScratchDateSection } from './components/ScratchDateSection';
import { VenueMapSection } from './components/VenueMapSection';
import { WEDDING } from './data/wedding';
import { nasheedAudio } from './lib/nasheedAudio';

export default function App() {
  const [envelopeKey, setEnvelopeKey] = useState(0);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [envelopeDismissed, setEnvelopeDismissed] = useState(false);

  // Prevent background scrolling while closed envelope is visible
  useEffect(() => {
    if (!envelopeDismissed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [envelopeDismissed]);

  const handleStartOpen = () => {
    setEnvelopeOpen(true);
    nasheedAudio.play();
  };

  const handleFinished = () => {
    setEnvelopeDismissed(true);
  };

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setEnvelopeOpen(false);
    setEnvelopeDismissed(false);
    setEnvelopeKey((k) => k + 1);
  };

  return (
    <div className="relative min-h-[100svh] w-full bg-[#EFE6D8]">
      {/* Subtle warm ambient silk & gold background framing for wide desktop screens */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        style={{
          background:
            'radial-gradient(circle at 20% 25%, rgba(255,250,238,0.85) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(226,195,134,0.35) 0%, transparent 48%), linear-gradient(135deg, #EFE5D5 0%, #E7D8C0 50%, #EFE5D5 100%)',
        }}
        aria-hidden="true"
      />

      {/* Quiet desktop side editorial accents so wide viewports feel composed & luxurious */}
      <aside
        className="pointer-events-none fixed left-8 top-1/2 hidden -translate-y-1/2 flex-col items-start gap-2 xl:flex"
        aria-hidden="true"
      >
        <p className="font-serif-royal text-[11px] font-medium tracking-[0.26em] text-[#8E7047] uppercase">
          {WEDDING.blessing}
        </p>
        <p className="font-script text-gold-foil text-[40px] leading-none">
          {WEDDING.bride} &amp; {WEDDING.groom}
        </p>
        <p className="font-serif-royal text-[15px] italic text-[#7B5F3A]">
          {WEDDING.date.fullFormatted}
        </p>
      </aside>

      <aside
        className="pointer-events-none fixed right-8 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-2 text-right xl:flex"
        aria-hidden="true"
      >
        <p className="font-serif-royal text-[11px] font-medium tracking-[0.26em] text-[#8E7047] uppercase">
          Venue
        </p>
        <p className="font-serif-royal text-[19px] font-semibold text-[#5A4224]">
          {WEDDING.venue.name}
        </p>
        <p className="font-serif-royal text-[14px] text-[#7B5F3A]">
          {WEDDING.venue.city}
        </p>
      </aside>

      {/* Main Mobile-First Royal Invitation Scroll Column */}
      <main className="relative z-10 mx-auto w-full max-w-[460px] bg-[#FAF6F0] shadow-[0_0_80px_rgba(92,66,34,0.18)]">
        <HeroArch isRevealed={envelopeOpen} />
        <ScratchDateSection />
        <InvitationCard />
        <CountdownSection />
        <VenueMapSection />
        <ClosingFooter onReplayEnvelope={handleReplayEnvelope} />
      </main>

      {/* Floating Golden Play/Pause Audio Button (bottom right, matching the video) */}
      <AudioFloatingButton visible={envelopeDismissed} />

      {/* Interactive Embossed Ivory Envelope Opening with "S&S" Wax Seal */}
      <EnvelopeIntro
        key={envelopeKey}
        onStartOpen={handleStartOpen}
        onFinished={handleFinished}
      />
    </div>
  );
}
