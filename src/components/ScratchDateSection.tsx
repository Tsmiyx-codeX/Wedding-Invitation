import { useCallback, useEffect, useRef, useState } from 'react';
import { WEDDING } from '../data/wedding';
import { useReveal } from '../lib/useReveal';

interface ScratchCardProps {
  value: string;
  label: string;
  isRevealed: boolean;
  onReveal: () => void;
}

function ScratchCard({ value, label, isRevealed, onReveal }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [fading, setFading] = useState(false);

  const paintFoil = useCallback((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // Rich champagne-to-ivory brushed metallic gold gradient matching the video
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#E8CE95');
    grad.addColorStop(0.28, '#D7B26A');
    grad.addColorStop(0.55, '#F2E3BF');
    grad.addColorStop(0.82, '#C89E4F');
    grad.addColorStop(1, '#E1C481');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft diagonal satin highlight
    const sheen = ctx.createRadialGradient(w * 0.3, h * 0.25, 4, w * 0.45, h * 0.45, w * 0.9);
    sheen.addColorStop(0, 'rgba(255, 253, 245, 0.58)');
    sheen.addColorStop(0.45, 'rgba(255, 246, 222, 0.14)');
    sheen.addColorStop(1, 'rgba(155, 118, 48, 0.14)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Fine brushed foil horizontal sheen lines
    ctx.strokeStyle = 'rgba(255, 252, 240, 0.16)';
    ctx.lineWidth = 1;
    for (let y = 3; y < h; y += 5) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y + ((y % 10) - 5) * 0.15);
      ctx.stroke();
    }

    // Subtle inner foil filigree border
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.42)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(8, 8, w - 16, h - 16);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    paintFoil(canvas);
  }, [paintFoil]);

  useEffect(() => {
    if (isRevealed && !fading) {
      setFading(true);
    }
  }, [isRevealed, fading]);

  const checkProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    const step = 16;
    let sampled = 0;
    for (let i = 3; i < data.length; i += 4 * step) {
      sampled++;
      if (data[i] < 90) transparent++;
    }
    if (sampled > 0 && transparent / sampled > 0.36) {
      setFading(true);
      onReveal();
    }
  }, [isRevealed, onReveal]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed || fading) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;

    if (strokeCountRef.current % 6 === 0) {
      checkProgress();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed || fading) return;
    scratchingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!scratchingRef.current || isRevealed || fading) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!scratchingRef.current) return;
    scratchingRef.current = false;
    lastPointRef.current = null;
    checkProgress();
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        className={`relative aspect-square w-full max-w-[106px] overflow-hidden rounded-xl border transition-all duration-700 ${
          isRevealed
            ? 'border-[#D8BE87] shadow-[0_6px_22px_rgba(196,158,84,0.28)]'
            : 'border-[#E6D6B7] shadow-[0_4px_14px_rgba(130,102,60,0.12)]'
        } bg-gradient-to-br from-[#FFFDF9] via-[#FBF6EC] to-[#F4EBDA]`}
      >
        {/* Revealed Date Value underneath the golden foil */}
        <div
          className={`flex h-full w-full items-center justify-center transition-transform duration-700 ${
            isRevealed ? 'scale-100' : 'scale-95'
          }`}
        >
          <span className="font-serif-royal tabular-nums text-[clamp(1.6rem,6vw,2rem)] font-medium tracking-tight text-[#5E4424]">
            {value}
          </span>
        </div>

        {/* Interactive Gold Foil Scratch Canvas */}
        <canvas
          ref={canvasRef}
          width={220}
          height={220}
          aria-label={`Scratch to reveal the wedding ${label.toLowerCase()}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`absolute inset-0 h-full w-full cursor-pointer touch-none transition-opacity duration-700 ${
            fading ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        />

        {/* Subtle moving light sheen while un-scratched */}
        {!fading && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="animate-foil-shimmer absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          </div>
        )}
      </div>

      <span className="font-serif-royal text-[11px] font-medium tracking-[0.22em] text-[#8A6D48] uppercase">
        {label}
      </span>
    </div>
  );
}

export function ScratchDateSection() {
  const { ref, visible } = useReveal(0.15);
  const [revealed, setRevealed] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const allRevealed = revealed[0] && revealed[1] && revealed[2];

  const markRevealed = useCallback((index: 0 | 1 | 2) => {
    setRevealed((prev) => {
      if (prev[index]) return prev;
      const next: [boolean, boolean, boolean] = [...prev];
      next[index] = true;
      return next;
    });
  }, []);

  const revealAll = () => {
    setRevealed([true, true, true]);
  };

  return (
    <section
      id="scratch-date"
      ref={ref}
      aria-label="Scratch to reveal the Nikah date"
      className="relative overflow-hidden bg-[#FAF6F0] px-6 pb-16 pt-14 text-center"
    >
      {/* Delicate corner floral sprigs blended seamlessly into ivory paper */}
      <img
        src={WEDDING.assets.floralCorner}
        alt=""
        referrerPolicy="no-referrer"
        aria-hidden="true"
        className="blend-ivory pointer-events-none absolute -left-10 -top-6 w-36 opacity-80"
      />
      <img
        src={WEDDING.assets.floralCorner}
        alt=""
        referrerPolicy="no-referrer"
        aria-hidden="true"
        className="blend-ivory pointer-events-none absolute -right-10 -top-6 w-36 -scale-x-100 opacity-80"
      />

      <div className={`relative z-10 ${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
        <h2 className="font-script text-gold-foil text-[44px] leading-tight font-normal">
          The Date
        </h2>

        <div className="mt-1 flex items-center justify-center gap-2 text-[14px] text-[#8B6F4A]">
          <span className="text-[11px] text-[#C9A45C]" aria-hidden="true">
            ✦
          </span>
          <p className="font-serif-royal italic tracking-wide">
            {allRevealed ? 'Save our blessed date' : 'Scratch to reveal the date'}
          </p>
          <span className="text-[11px] text-[#C9A45C]" aria-hidden="true">
            ✦
          </span>
        </div>

        {/* 3-card interactive metallic gold scratch row */}
        <div className="mx-auto mt-8 grid max-w-[348px] grid-cols-3 gap-3.5">
          <ScratchCard
            value={WEDDING.date.day}
            label="Day"
            isRevealed={revealed[0]}
            onReveal={() => markRevealed(0)}
          />
          <ScratchCard
            value={WEDDING.date.month}
            label="Month"
            isRevealed={revealed[1]}
            onReveal={() => markRevealed(1)}
          />
          <ScratchCard
            value={WEDDING.date.year}
            label="Year"
            isRevealed={revealed[2]}
            onReveal={() => markRevealed(2)}
          />
        </div>

        {/* Revealed weekday & time banner or quiet accessibility trigger */}
        <div className="mt-6 min-h-[36px]">
          {allRevealed ? (
            <p className="font-serif-royal text-[18px] font-medium tracking-[0.04em] text-[#664A28] transition-opacity duration-700">
              {WEDDING.date.dayOfWeek} · At {WEDDING.date.time}
            </p>
          ) : (
            <button
              type="button"
              onClick={revealAll}
              className="font-serif-royal min-h-[36px] cursor-pointer px-3 text-[13px] italic tracking-wide text-[#9A7C52] underline decoration-[#D8BF8A] underline-offset-4 transition-colors hover:text-[#6B4F2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] rounded"
            >
              Tap here to reveal instantly
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
