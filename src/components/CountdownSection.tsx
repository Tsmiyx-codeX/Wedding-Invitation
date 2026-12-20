import { useEffect, useState } from 'react';
import { WEDDING } from '../data/wedding';
import { useReveal } from '../lib/useReveal';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(WEDDING.date.isoTarget).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, completed: false };
}

function pad(value: number, minLen = 2): string {
  return String(value).padStart(minLen, '0');
}

export function CountdownSection() {
  const { ref, visible } = useReveal(0.16);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="countdown"
      ref={ref}
      aria-label="Countdown to the Nikah Ceremony"
      className="relative overflow-hidden bg-[#FAF6F0] px-6 pb-14 pt-12 text-center"
    >
      <div className={`${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
        <div className="mx-auto mb-5 flex w-28 items-center gap-2.5" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D5B574]" />
          <span className="text-[10px] text-[#C9A45C]">✦</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D5B574]" />
        </div>

        <h2 className="font-script text-gold-foil text-[40px] leading-tight font-normal">
          The Celebration Begins
        </h2>

        {timeLeft.completed ? (
          <p className="font-serif-royal mt-5 text-[22px] italic text-[#6B4E2B]">
            Alhamdulillah — Our Blessed Union
          </p>
        ) : (
          <div className="mx-auto mt-5 flex max-w-[360px] items-start justify-center gap-2 sm:gap-3">
            <div className="flex min-w-[68px] flex-col items-center">
              <span className="font-serif-royal tabular-nums text-[clamp(2rem,8.5vw,2.7rem)] font-normal leading-none tracking-tight text-[#5E4424]">
                {pad(timeLeft.days, timeLeft.days >= 100 ? 3 : 2)}
              </span>
              <span className="font-serif-royal mt-2 text-[12px] tracking-[0.14em] text-[#8B6F4A]">
                Days
              </span>
            </div>

            <span className="font-serif-royal pt-1 text-[28px] leading-none text-[#C9A45C]" aria-hidden="true">
              :
            </span>

            <div className="flex min-w-[54px] flex-col items-center">
              <span className="font-serif-royal tabular-nums text-[clamp(2rem,8.5vw,2.7rem)] font-normal leading-none tracking-tight text-[#5E4424]">
                {pad(timeLeft.hours)}
              </span>
              <span className="font-serif-royal mt-2 text-[12px] tracking-[0.14em] text-[#8B6F4A]">
                Hours
              </span>
            </div>

            <span className="font-serif-royal pt-1 text-[28px] leading-none text-[#C9A45C]" aria-hidden="true">
              :
            </span>

            <div className="flex min-w-[54px] flex-col items-center">
              <span className="font-serif-royal tabular-nums text-[clamp(2rem,8.5vw,2.7rem)] font-normal leading-none tracking-tight text-[#5E4424]">
                {pad(timeLeft.minutes)}
              </span>
              <span className="font-serif-royal mt-2 text-[12px] tracking-[0.14em] text-[#8B6F4A]">
                Minutes
              </span>
            </div>

            <span className="font-serif-royal pt-1 text-[28px] leading-none text-[#C9A45C]" aria-hidden="true">
              :
            </span>

            <div className="flex min-w-[54px] flex-col items-center">
              <span className="font-serif-royal tabular-nums text-[clamp(2rem,8.5vw,2.7rem)] font-normal leading-none tracking-tight text-[#5E4424]">
                {pad(timeLeft.seconds)}
              </span>
              <span className="font-serif-royal mt-2 text-[12px] tracking-[0.14em] text-[#8B6F4A]">
                Seconds
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
