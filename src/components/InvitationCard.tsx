import { WEDDING } from '../data/wedding';
import { useReveal } from '../lib/useReveal';

export function InvitationCard() {
  const { ref, visible } = useReveal(0.14);

  return (
    <section
      id="invitation"
      ref={ref}
      aria-label="Formal Nikah Invitation Details"
      className="relative overflow-hidden bg-[#FAF6F0] px-5 py-10"
    >
      <div
        className={`relative mx-auto max-w-[392px] ${visible ? 'reveal-visible' : 'reveal-hidden'}`}
      >
        {/* Ornate Double-Gold Scalloped Arched Invitation Card */}
        <div
          className="relative overflow-hidden border border-[#DEC9A2] bg-gradient-to-b from-[#FFFEFA] via-[#FAF5EC] to-[#F6EFE2] px-6 pb-12 pt-14 text-center shadow-[0_12px_40px_rgba(128,98,54,0.08)]"
          style={{ borderRadius: '200px 200px 24px 24px' }}
        >
          {/* Inner hairline gold arch frame */}
          <div
            className="pointer-events-none absolute inset-2.5 border border-[#DFC798]/70"
            style={{ borderRadius: '190px 190px 18px 18px' }}
            aria-hidden="true"
          />

          {/* Subtle bottom corner watercolor roses */}
          <img
            src={WEDDING.assets.floralCorner}
            alt=""
            referrerPolicy="no-referrer"
            aria-hidden="true"
            className="blend-ivory pointer-events-none absolute -bottom-8 -left-9 w-32 opacity-75"
          />
          <img
            src={WEDDING.assets.floralCorner}
            alt=""
            referrerPolicy="no-referrer"
            aria-hidden="true"
            className="blend-ivory pointer-events-none absolute -bottom-8 -right-9 w-32 -scale-x-100 opacity-75"
          />

          {/* Delicate top floral finial ornament */}
          <div className="relative z-10 flex flex-col items-center">
            <svg
              className="mb-3 h-7 w-28 text-[#C9A45C]"
              viewBox="0 0 120 28"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 14H46M74 14H108"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M60 4C63 9 67 11 71 14C67 17 63 19 60 24C57 19 53 17 49 14C53 11 57 9 60 4Z"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle cx="60" cy="14" r="2.2" fill="currentColor" />
            </svg>

            {/* Sacred Bismillah Calligraphy */}
            <p
              className="font-arabic text-gold-foil text-[22px] leading-relaxed"
              dir="rtl"
              lang="ar"
            >
              {WEDDING.arabicBismillah}
            </p>

            <p className="font-serif-royal mt-4 text-[11px] font-medium tracking-[0.24em] text-[#8F7048] uppercase">
              {WEDDING.blessing}
            </p>

            <p className="font-serif-royal mt-2 text-[12px] tracking-[0.2em] text-[#7D623F] uppercase">
              You are invited to the
            </p>
            <p className="font-serif-royal mt-0.5 text-[13px] font-semibold tracking-[0.2em] text-[#664B2B] uppercase">
              Nikah Ceremony of
            </p>

            {/* Bride & Groom Names */}
            <div className="mt-5 flex flex-col items-center">
              <h3 className="font-script text-gold-foil text-[54px] leading-[1.02] font-normal">
                {WEDDING.bride}
              </h3>

              <div className="my-1.5 flex w-28 items-center gap-3">
                <span className="h-px flex-1 bg-[#D9BE89]" />
                <span className="font-serif-royal text-[12px] font-medium tracking-[0.2em] text-[#9A7A4C] uppercase">
                  With
                </span>
                <span className="h-px flex-1 bg-[#D9BE89]" />
              </div>

              <h3 className="font-script text-gold-foil text-[54px] leading-[1.02] font-normal">
                {WEDDING.groom}
              </h3>
            </div>

            {/* Date & Time summary */}
            <div className="mt-6 space-y-1 text-[#5D4426]">
              <p className="font-serif-royal text-[17px] font-semibold tracking-wide">
                On {WEDDING.date.fullFormatted}
              </p>
              <p className="font-serif-royal text-[16px] italic text-[#7B5F3B]">
                At {WEDDING.date.time}
              </p>
            </div>

            {/* Delicate Gold Hairline Divider */}
            <div className="my-6 flex w-36 items-center gap-2.5" aria-hidden="true">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A45C]" />
              <span className="text-[10px] text-[#C9A45C]">✦</span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A45C]" />
            </div>

            {/* Family Compliments */}
            <p className="font-script text-[24px] leading-snug text-[#8C6A36]">
              With Best Compliments From
            </p>
            <p className="font-serif-royal mt-1 text-[17px] font-semibold tracking-wide text-[#573E21]">
              {WEDDING.compliments.primary}
            </p>
            <p className="font-serif-royal mt-0.5 text-[15px] italic text-[#7D613D]">
              {WEDDING.compliments.secondary}
            </p>

            {/* Closing prayer note */}
            <p className="font-serif-royal mx-auto mt-6 max-w-[260px] text-[15px] italic leading-relaxed text-[#7E6545]">
              Join us in prayer, joy, and cherished memories as we begin our forever together.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
