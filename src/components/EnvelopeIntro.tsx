
import { useMemo, useState } from 'react';
import { WEDDING } from '../data/wedding';
import { nasheedAudio } from '../lib/nasheedAudio';

interface EnvelopeIntroProps {
  onStartOpen: () => void;
  onFinished: () => void;
}

type EnvelopePhase = 'closed' | 'glowing' | 'opening' | 'done';

/** Perfectly symmetrical scalloped wax seal path centered at (64, 64) */
const SCALLOP_SEAL_PATH =
  'M64,4 C69.5,4 73.2,8.5 78.4,9.8 C83.6,11.1 89.2,8.4 93.6,12.2 C98,16 97.6,21.8 101.2,26 C104.8,30.2 110.8,30.8 113.2,36 C115.6,41.2 112.4,46.4 113.8,51.8 C115.2,57.2 121,60.6 121,64 C121,67.4 115.2,70.8 113.8,76.2 C112.4,81.6 115.6,86.8 113.2,92 C110.8,97.2 104.8,97.8 101.2,102 C97.6,106.2 98,112 93.6,115.8 C89.2,119.6 83.6,116.9 78.4,118.2 C73.2,119.5 69.5,124 64,124 C58.5,124 54.8,119.5 49.6,118.2 C44.4,116.9 38.8,119.6 34.4,115.8 C30,112 30.4,106.2 26.8,102 C23.2,97.8 17.2,97.2 14.8,92 C12.4,86.8 15.6,81.6 14.2,76.2 C12.8,70.8 7,67.4 7,64 C7,60.6 12.8,57.2 14.2,51.8 C15.6,46.4 12.4,41.2 14.8,36 C17.2,30.8 23.2,30.2 26.8,26 C30.4,21.8 30,16 34.4,12.2 C38.8,8.4 44.4,11.1 49.6,9.8 C54.8,8.5 58.5,4 64,4 Z';

export function EnvelopeIntro({ onStartOpen, onFinished }: EnvelopeIntroProps) {
  const [phase, setPhase] = useState<EnvelopePhase>('closed');

  const seamSparkles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const dist = 48 + (i % 5) * 32;
        const isDiagonal = i % 2 === 0;

        return {
          id: i,
          top: isDiagonal
            ? `${18 + ((i * 17) % 64)}%`
            : `${50 + Math.sin(angle) * 28}%`,
          left: isDiagonal
            ? `${16 + ((i * 23) % 68)}%`
            : `${50 + Math.cos(angle) * 28}%`,
          bx: `${Math.cos(angle) * dist}px`,
          by: `${Math.sin(angle) * dist - 18}px`,
          size: 3 + (i % 4) * 1.5,
          delay: `${(i % 8) * 0.08}s`,
          dur: `${0.95 + (i % 4) * 0.25}s`,
        };
      }),
    []
  );

  const handleOpen = () => {
    if (phase !== 'closed') return;

    // Start the wedding music when the visitor taps the seal.
    void nasheedAudio.play();

    onStartOpen();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setPhase('done');
      onFinished();
      return;
    }

    setPhase('glowing');

    window.setTimeout(() => {
      setPhase('opening');
    }, 850);

    window.setTimeout(() => {
      setPhase('done');
      onFinished();
    }, 2050);
  };

  if (phase === 'done') return null;

  const isGlowing = phase === 'glowing' || phase === 'opening';
  const isOpening = phase === 'opening';

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F4EDE2] transition-opacity duration-700 ${
        isOpening ? 'pointer-events-none' : ''
      }`}
      style={{
        opacity: isOpening ? 0 : 1,
        transitionDelay: isOpening ? '650ms' : '0ms',
      }}
      role="dialog"
      aria-label="Open Saira and Saleem Nikah Invitation"
    >
      {/* Mobile-proportioned envelope stage */}
      <div
        className="relative h-full w-full max-w-[460px] overflow-hidden bg-[#F6F0E6] shadow-[0_20px_70px_rgba(90,66,36,0.22)]"
        style={{ perspective: '1200px' }}
      >
        {/* Inner golden light chamber */}
        <div
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, #FFFDF7 0%, #FFEFC8 32%, #EBC983 65%, #F5EBDA 100%)',
            opacity: isGlowing ? 1 : 0.25,
          }}
        />

        {/* Golden seam light rays */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
            isGlowing ? 'opacity-100' : 'opacity-40 animate-seam-glow'
          }`}
        >
          <svg
            className="h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <filter id="goldGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur
                  stdDeviation={isGlowing ? '2.2' : '0.9'}
                  result="blur"
                />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <line
              x1="0"
              y1="0"
              x2="100"
              y2="100"
              stroke={isGlowing ? '#F6D380' : '#E3CAA0'}
              strokeWidth={isGlowing ? '1.3' : '0.35'}
              filter="url(#goldGlow)"
            />

            <line
              x1="100"
              y1="0"
              x2="0"
              y2="100"
              stroke={isGlowing ? '#F6D380' : '#E3CAA0'}
              strokeWidth={isGlowing ? '1.3' : '0.35'}
              filter="url(#goldGlow)"
            />
          </svg>
        </div>

        {/* LEFT EMBOSSED FLAP */}
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            clipPath: 'polygon(0 0, 50% 50%, 0 100%)',
            transform: isOpening
              ? 'translate3d(-72%, 0, 0) scale(0.96)'
              : 'translate3d(0, 0, 0)',
          }}
        >
          <img
            src={WEDDING.assets.envelopeLace}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.18] object-cover brightness-[1.03] contrast-[0.98]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#EDE3D3]/20 via-transparent to-[#B6986E]/18" />
        </div>

        {/* RIGHT EMBOSSED FLAP */}
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)',
            transform: isOpening
              ? 'translate3d(72%, 0, 0) scale(0.96)'
              : 'translate3d(0, 0, 0)',
          }}
        >
          <img
            src={WEDDING.assets.envelopeLace}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.18] object-cover brightness-[1.02] contrast-[0.98]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#EDE3D3]/20 via-transparent to-[#B6986E]/18" />
        </div>

        {/* BOTTOM EMBOSSED FLAP */}
        <div
          className="pointer-events-none absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)',
            transform: isOpening
              ? 'translate3d(0, 76%, 0) scale(0.96)'
              : 'translate3d(0, 0, 0)',
            filter: 'drop-shadow(0 -2px 8px rgba(130, 102, 66, 0.14))',
          }}
        >
          <img
            src={WEDDING.assets.envelopeLace}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.18] object-cover brightness-[1.05] contrast-[0.96]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#EDE3D3]/15 via-transparent to-[#FFF8EC]/35" />
        </div>

        {/* DIAGONAL CREASE LINES */}
        <svg
          className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700 ${
            isOpening ? 'opacity-0' : 'opacity-100'
          }`}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="0"
            y1="0"
            x2="50"
            y2="50"
            stroke="rgba(168,136,88,0.28)"
            strokeWidth="0.28"
          />
          <line
            x1="100"
            y1="0"
            x2="50"
            y2="50"
            stroke="rgba(168,136,88,0.28)"
            strokeWidth="0.28"
          />
          <line
            x1="0"
            y1="100"
            x2="50"
            y2="50"
            stroke="rgba(168,136,88,0.24)"
            strokeWidth="0.25"
          />
          <line
            x1="100"
            y1="100"
            x2="50"
            y2="50"
            stroke="rgba(168,136,88,0.24)"
            strokeWidth="0.25"
          />

          {isGlowing && (
            <>
              <line x1="0" y1="0" x2="50" y2="50" stroke="#FFE39C" strokeWidth="0.9" />
              <line x1="100" y1="0" x2="50" y2="50" stroke="#FFE39C" strokeWidth="0.9" />
              <line x1="0" y1="100" x2="50" y2="50" stroke="#FFD87D" strokeWidth="0.7" />
              <line x1="100" y1="100" x2="50" y2="50" stroke="#FFD87D" strokeWidth="0.7" />
            </>
          )}
        </svg>

        {/* TOP EMBOSSED FLAP */}
        <div
          className="pointer-events-none absolute inset-0 origin-top transition-transform duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 50%)',
            transform: isOpening
              ? 'rotateX(168deg) translateY(-10%)'
              : 'rotateX(0deg)',
            filter: 'drop-shadow(0 8px 18px rgba(110, 82, 42, 0.2))',
          }}
        >
          <img
            src={WEDDING.assets.envelopeLace}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full scale-[1.18] object-cover brightness-[1.06] contrast-[0.98]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF5EC]/10 via-transparent to-[#B8986A]/16" />
        </div>

        {/* CENTER GOLD LIGHT FLARE */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className="rounded-full transition-all duration-1000"
            style={{
              width: isOpening ? '520px' : isGlowing ? '260px' : '168px',
              height: isOpening ? '520px' : isGlowing ? '260px' : '168px',
              background:
                'radial-gradient(circle, rgba(255,244,205,0.95) 0%, rgba(235,198,118,0.55) 45%, rgba(235,198,118,0) 72%)',
              opacity: isOpening ? 0.95 : isGlowing ? 0.9 : 0.45,
            }}
          />
        </div>

        {/* SPARKLE PARTICLES */}
        {isGlowing && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {seamSparkles.map((s) => (
              <span
                key={s.id}
                className="animate-sparkle-burst absolute rounded-full bg-[#FFF6D6]"
                style={
                  {
                    top: s.top,
                    left: s.left,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    boxShadow: '0 0 10px 3px rgba(244, 200, 102, 0.85)',
                    '--bx': s.bx,
                    '--by': s.by,
                    '--bdur': s.dur,
                    animationDelay: s.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}

        {/* WAX SEAL */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center transition-all duration-[1050ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: isOpening
              ? 'translate3d(0, -34%, 0) scale(0.86)'
              : 'translate3d(0, 0, 0) scale(1)',
            opacity: isOpening ? 0 : 1,
          }}
        >
          <div className="relative flex h-[132px] w-[132px] items-center justify-center">
            {/* GOLDEN HALO */}
            <span
              className={`pointer-events-none absolute inset-0 rounded-full border border-[#DFBE75]/75 transition-all duration-700 ${
                isGlowing
                  ? 'scale-125 opacity-100 shadow-[0_0_28px_rgba(232,188,96,0.9)]'
                  : 'animate-seal-halo'
              }`}
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={handleOpen}
              aria-label="Tap the wax seal to open Saira and Saleem's Nikah invitation"
              className="pointer-events-auto relative flex h-[128px] w-[128px] cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-[1.04] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-4"
            >
              <svg
                viewBox="0 0 128 128"
                className="h-full w-full drop-shadow-[0_10px_22px_rgba(110,82,42,0.28)]"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="sealBody" cx="42%" cy="35%" r="68%">
                    <stop offset="0%" stopColor="#FFFDF9" />
                    <stop offset="58%" stopColor="#F5EEE2" />
                    <stop offset="100%" stopColor="#E4D7C0" />
                  </radialGradient>

                  <linearGradient id="sealRim" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                    <stop offset="55%" stopColor="#DCC9A9" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#C1A57B" stopOpacity="0.85" />
                  </linearGradient>

                  <radialGradient id="innerWell" cx="50%" cy="48%" r="52%">
                    <stop offset="0%" stopColor="#FFFCF6" />
                    <stop offset="76%" stopColor="#F3EADF" />
                    <stop offset="100%" stopColor="#E4D6BE" />
                  </radialGradient>

                  <linearGradient id="monogramGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8E6828" />
                    <stop offset="38%" stopColor="#C8A052" />
                    <stop offset="56%" stopColor="#E7CE90" />
                    <stop offset="82%" stopColor="#A67C32" />
                    <stop offset="100%" stopColor="#7C5A21" />
                  </linearGradient>
                </defs>

                <path
                  d={SCALLOP_SEAL_PATH}
                  fill="url(#sealBody)"
                  stroke="url(#sealRim)"
                  strokeWidth="1.2"
                />

                <circle
                  cx="64"
                  cy="64"
                  r="45.5"
                  fill="none"
                  stroke="#D8C29F"
                  strokeWidth="1"
                  opacity="0.7"
                />

                <circle
                  cx="64"
                  cy="64"
                  r="42"
                  fill="url(#innerWell)"
                  stroke={isGlowing ? '#E4BE6D' : '#D5BF9B'}
                  strokeWidth={isGlowing ? '1.8' : '1.1'}
                />

                <text
                  x="63"
                  y="66"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="url(#monogramGold)"
                  style={{
                    fontFamily: "'Great Vibes', cursive",
                    fontSize: '39px',
                    fontWeight: 400,
                    letterSpacing: '-1px',
                  }}
                >
                  {WEDDING.monogram}
                </text>
              </svg>
            </button>
          </div>
        </div>

        {/* INVITATION PROMPT */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-12 z-20 flex flex-col items-center gap-1.5 text-center transition-opacity duration-500 ${
            isGlowing ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <p className="font-serif-royal text-[13px] tracking-[0.22em] text-[#7D623F]/90 uppercase">
            {WEDDING.blessing}
          </p>

          <p className="font-serif-royal text-[17px] italic text-[#5C4426]">
            Tap the seal to open invitation
          </p>
        </div>
      </div>
    </div>
  );
}
