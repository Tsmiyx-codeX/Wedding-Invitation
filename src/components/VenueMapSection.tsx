
import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { useReveal } from '../lib/useReveal';

export function VenueMapSection() {
  const { ref, visible } = useReveal(0.14);
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(WEDDING.venue.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="location"
      ref={ref}
      aria-label="Venue Location and Directions"
      className="relative overflow-hidden bg-[#FAF6F0] pb-16 pt-8 text-center"
    >
      <div className={visible ? 'reveal-visible' : 'reveal-hidden'}>

        {/* Location Heading */}
        <div className="relative z-10 px-6">
          <h2 className="font-script text-gold-foil text-[42px] leading-tight font-normal">
            Location
          </h2>

          <p className="font-serif-royal mt-2 text-[12px] font-semibold tracking-[0.22em] text-[#9A7A4A] uppercase">
            {WEDDING.venue.city}
          </p>

          <p className="font-serif-royal mt-1 text-[21px] font-semibold text-[#543D21]">
            {WEDDING.venue.name}
          </p>

          <p className="font-serif-royal mt-0.5 text-[15px] text-[#7D623F]">
            {WEDDING.venue.landmark} · {WEDDING.venue.postalLine}
          </p>
        </div>

        {/* Venue Image */}
        <div className="relative mt-5 h-[240px] w-full overflow-hidden">
          <img
            src={WEDDING.assets.venueHall}
            alt="Wedding venue"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />

          {/* Top Fade */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-14"
            style={{
              background:
                'linear-gradient(to bottom, #FAF6F0 0%, transparent 100%)',
            }}
          />

          {/* Bottom Fade */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
            style={{
              background:
                'linear-gradient(to top, #FAF6F0 0%, transparent 100%)',
            }}
          />

          {/* Floral Corners */}
          <img
            src={WEDDING.assets.floralCorner}
            alt=""
            aria-hidden="true"
            className="blend-ivory pointer-events-none absolute -bottom-6 -left-8 w-28 opacity-90"
          />

          <img
            src={WEDDING.assets.floralCorner}
            alt=""
            aria-hidden="true"
            className="blend-ivory pointer-events-none absolute -bottom-6 -right-8 w-28 -scale-x-100 opacity-90"
          />
        </div>

        {/* Google Map - Properly Below Venue Image */}
        <div className="relative z-10 mx-auto mt-6 w-full max-w-[400px] px-5">

          <div className="rounded-2xl border border-[#D8BE87] bg-[#F7F1E5] p-2 shadow-[0_12px_34px_rgba(118,90,46,0.16)]">

            <div className="relative h-[260px] w-full overflow-hidden rounded-xl border border-[#E5D4B2] bg-[#F0E8DA]">

              {/* Map Fallback */}
              <div
                className="absolute inset-0 flex items-center justify-center bg-[#F4EDE1]"
                aria-hidden="true"
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#B93A32] text-white shadow-lg">
                    <MapPin className="h-6 w-6" />
                  </span>

                  <span className="font-serif-royal text-sm font-semibold text-[#5B4223]">
                    Siddharth Hall, Mapusa
                  </span>
                </div>
              </div>

              {/* Google Maps */}
              <iframe
                title="Siddharth Hall Google Maps Location"
                src={WEDDING.venue.embedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 z-10 block h-full w-full border-0"
              />

              {/* Map Navigation Overlay */}
              <a
                href={WEDDING.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open location in Google Maps"
                className="group absolute inset-0 z-20 flex flex-col justify-between p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A87D34]"
              >
                <div className="flex justify-start">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5D3AD] bg-[#FFFCF5]/95 px-2.5 py-1 text-xs text-[#5B4326] shadow-sm">
                    Open in Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#DEC9A2] bg-[#5C4325]/90 px-3 py-2 text-xs tracking-wide text-[#FFFBF2] shadow-sm">
                    <MapPin className="h-3.5 w-3.5" />
                    Tap to navigate via Google Maps
                  </span>
                </div>
              </a>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col items-center justify-center gap-3">

            <a
              href={WEDDING.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif-royal inline-flex min-h-[48px] w-[210px] items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-[#CFA95D] to-[#A67C32] px-5 py-3 text-[15px] font-semibold tracking-wide text-[#FFFDF7] shadow-[0_6px_18px_rgba(148,112,48,0.28)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <MapPin className="h-4 w-4" />
              Open Google Maps
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="font-serif-royal inline-flex min-h-[48px] w-[210px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D7BE8A] bg-[#FFFCF6] px-4 py-3 text-[15px] font-medium text-[#6B4F2C] transition-colors hover:bg-[#F5EBDA] active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#6B8456]" />
                  Address Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#A9823C]" />
                  Copy Address
                </>
              )}
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}
