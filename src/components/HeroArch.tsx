import { useEffect, useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WEDDING } from '../data/wedding';

interface HeroArchProps {
  isRevealed: boolean;
}

const WALK_FRAMES = [
  WEDDING.assets.heroArch,
  WEDDING.assets.heroStep2,
  WEDDING.assets.heroStep3,
] as const;

export function HeroArch({ isRevealed }: HeroArchProps) {
  // Smooth 3-step walking progression toward the sunlit mosque (0 -> 1 -> 2 -> hold -> reset gracefully)
  const [walkStep, setWalkStep] = useState(0);

  useEffect(() => {
    if (!isRevealed) {
      setWalkStep(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setWalkStep(0);
      return;
    }

    // Sequence mimicking 1 -> 2 -> 3 gentle steps walking toward the mosque
    let timeouts: number[] = [];

    const startCycle = () => {
      setWalkStep(0);
      timeouts = [
        window.setTimeout(() => setWalkStep(1), 1600),
        window.setTimeout(() => setWalkStep(2), 3400),
        window.setTimeout(() => setWalkStep(1), 6200),
        window.setTimeout(() => startCycle(), 8000),
      ];
    };

    const initialDelay = window.setTimeout(startCycle, 400);

    return () => {
      window.clearTimeout(initialDelay);
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [isRevealed]);

  const dustParticles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${12 + ((i * 19) % 76)}%`,
        top: `${16 + ((i * 29) % 66)}%`,
        size: 2.5 + (i % 3) * 1.5,
        dx: `${(i % 2 === 0 ? 1 : -1) * (8 + (i % 5) * 4)}px`,
        dur: `${3.6 + (i % 4) * 0.9}s`,
        delay: `${(i % 6) * 0.45}s`,
      })),
    []
  );

  const handleScrollDown = () => {
    const next = document.getElementById('scratch-date');
    if (next) {
      next.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Saira and Saleem Nikah Welcome"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#FAF6F0]"
    >
      {/* Layer 0: Base razor-sharp Mughal arch, roses, lanterns, and mosque */}
      <img
        src={WALK_FRAMES[0]}
        alt="Royal ivory arched courtyard with hanging lanterns, grand mosque domes, and bride and groom walking together"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover object-bottom transition-transform duration-[1800ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isRevealed ? 'scale-100' : 'scale-[1.06]'
        }`}
      />

      {/* Masked couple-walking layers (Step 2 & Step 3) crossfading gracefully ONLY along the marble path */}
      {[1, 2].map((idx) => (
        <img
          key={idx}
          src={WALK_FRAMES[idx]}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom transition-all duration-[1500ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{
            opacity: walkStep === idx ? 1 : 0,
            transform:
              walkStep === idx
                ? `translate3d(0, ${idx === 1 ? '-2px' : '-4px'}, 0) scale(${idx === 1 ? 1.008 : 1.015})`
                : 'translate3d(0, 0, 0) scale(1)',
            // Feather mask keeps the outer arch, roses, lanterns & sky 100% locked while animating the walking couple
            WebkitMaskImage:
              'radial-gradient(ellipse 46% 36% at 50% 76%, black 58%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 46% 36% at 50% 76%, black 58%, transparent 100%)',
          }}
        />
      ))}

      {/* Subtle warm sunlit shimmer drifting ahead of the couple toward the mosque doorway */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[26%] mx-auto h-40 w-44 rounded-full transition-opacity duration-[1600ms]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,246,214,0.48) 0%, rgba(244,208,128,0.16) 50%, transparent 78%)',
          opacity: walkStep === 2 ? 0.9 : walkStep === 1 ? 0.6 : 0.35,
        }}
        aria-hidden="true"
      />

      {/* Subtle warm luminous top scrim so calligraphy pops cleanly against the arch sky */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%]"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 50% 34%, rgba(255,252,244,0.82) 0%, rgba(255,248,232,0.42) 55%, rgba(255,248,232,0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Gentle bottom ivory melt so scrolling transitions seamlessly into The Date section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
        style={{
          background:
            'linear-gradient(to top, #FAF6F0 0%, rgba(250,246,240,0.68) 45%, rgba(250,246,240,0) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Hanging lantern breathing glow halos matching the illustration's left & right lanterns */}
      <div
        className="animate-lantern-glow pointer-events-none absolute left-[8%] top-[40%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,222,130,0.65) 0%, rgba(235,176,72,0.18) 55%, transparent 78%)',
        }}
        aria-hidden="true"
      />
      <div
        className="animate-lantern-glow pointer-events-none absolute right-[8%] top-[40%] h-20 w-20 translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,222,130,0.65) 0%, rgba(235,176,72,0.18) 55%, transparent 78%)',
          animationDelay: '1.2s',
        }}
        aria-hidden="true"
      />

      {/* Floating ambient golden sparkles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {dustParticles.map((p) => (
          <span
            key={p.id}
            className="animate-float-dust absolute rounded-full bg-[#FFF7DF]"
            style={
              {
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                boxShadow: '0 0 8px 2px rgba(236, 198, 114, 0.72)',
                '--dx': p.dx,
                '--dur': p.dur,
                '--delay': p.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Arch Typography Centerpiece */}
      <div
        className={`relative z-10 flex min-h-[100svh] flex-col items-center justify-between px-6 pb-7 pt-[16svh] text-center transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isRevealed ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
        }`}
      >
        <div className="flex flex-col items-center">
          <p className="font-serif-royal text-[12px] font-medium tracking-[0.26em] text-[#8E6E42] uppercase">
            {WEDDING.blessing}
          </p>
          <p className="font-script mt-1 text-[23px] leading-tight text-[#7D5E36]">
            Welcome to the
          </p>
          <h1 className="font-script text-gold-foil mt-0.5 text-[clamp(2.4rem,9vw,3.1rem)] leading-[1.06] font-normal">
            {WEDDING.eventTitle}
          </h1>
          <p className="font-serif-royal my-0.5 text-[15px] italic tracking-[0.12em] text-[#8B6B40]">
            of
          </p>
          <div className="flex flex-col items-center leading-none">
            <span className="font-script text-gold-foil text-[clamp(2.85rem,11vw,3.75rem)] leading-[0.95] drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
              {WEDDING.bride}
            </span>
            <span className="font-script -my-1 text-[26px] text-[#B89049]">&amp;</span>
            <span className="font-script text-gold-foil text-[clamp(2.85rem,11vw,3.75rem)] leading-[0.95] drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
              {WEDDING.groom}
            </span>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <button
          type="button"
          onClick={handleScrollDown}
          className="animate-gentle-bob group flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full px-4 text-[#6B4F2C] transition-colors hover:text-[#4B361C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          aria-label="Scroll down to scratch and reveal the wedding date"
        >
          <span className="font-serif-royal text-[16px] italic tracking-wide drop-shadow-[0_1px_4px_rgba(255,250,240,0.95)]">
            Scroll down
          </span>
          <ChevronDown className="h-4 w-4 stroke-[1.6]" />
        </button>
      </div>
    </section>
  );
}
