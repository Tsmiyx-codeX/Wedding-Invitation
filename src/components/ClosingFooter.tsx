import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, Check, Music, RotateCcw, Share2 } from 'lucide-react';
import { WEDDING } from '../data/wedding';
import { downloadWeddingCalendar } from '../lib/calendar';
import { nasheedAudio } from '../lib/nasheedAudio';
import { useReveal } from '../lib/useReveal';

interface ClosingFooterProps {
  onReplayEnvelope: () => void;
}

export function ClosingFooter({ onReplayEnvelope }: ClosingFooterProps) {
  const { ref, visible } = useReveal(0.12);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [shareFeedback, setShareFeedback] = useState('');
  const [audioInfo, setAudioInfo] = useState(() => nasheedAudio.getState());

  useEffect(() => {
    return nasheedAudio.subscribe((state) => {
      setAudioInfo(state);
    });
  }, []);

  const handleShare = async () => {
    const shareData = {
      title: `${WEDDING.bride} & ${WEDDING.groom} — Nikah Invitation`,
      text: `In Sha Allah, join us for the Nikah ceremony of ${WEDDING.bride} & ${WEDDING.groom} on ${WEDDING.date.fullFormatted} at ${WEDDING.date.time}, ${WEDDING.venue.fullAddress}.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShareFeedback('Link copied');
        window.setTimeout(() => setShareFeedback(''), 2400);
      }
    } catch {
      // User dismissed share sheet
    }
  };

  const handlePickSong = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      nasheedAudio.loadCustomFile(file);
      nasheedAudio.play();
    }
    e.target.value = '';
  };

  return (
    <footer
      ref={ref}
      aria-label="Best Compliments and Invitation Actions"
      className="relative overflow-hidden bg-[#FAF6F0] px-6 pb-20 pt-2 text-center"
    >
      <div className={`${visible ? 'reveal-visible' : 'reveal-hidden'}`}>
        {/* Ornate Closing Compliments Block */}
        <div className="relative mx-auto max-w-[356px] border-y border-[#E3CFA8] py-9">
          <img
            src={WEDDING.assets.floralCorner}
            alt=""
            referrerPolicy="no-referrer"
            aria-hidden="true"
            className="blend-ivory pointer-events-none absolute -left-8 top-1/2 w-24 -translate-y-1/2 opacity-55"
          />
          <img
            src={WEDDING.assets.floralCorner}
            alt=""
            referrerPolicy="no-referrer"
            aria-hidden="true"
            className="blend-ivory pointer-events-none absolute -right-8 top-1/2 w-24 -translate-y-1/2 -scale-x-100 opacity-55"
          />

          <div className="relative z-10">
            <p className="font-script text-[26px] text-[#8F6B35]">
              With Best Compliments From
            </p>
            <p className="font-serif-royal mt-1.5 text-[20px] font-semibold text-[#543D21]">
              {WEDDING.compliments.primary}
            </p>
            <p className="font-serif-royal mt-0.5 text-[15px] italic text-[#7D613D]">
              {WEDDING.compliments.secondary}
            </p>

            <p className="font-script text-gold-foil mt-6 text-[36px] leading-none">
              {WEDDING.bride} &amp; {WEDDING.groom}
            </p>
            <p className="font-serif-royal mt-1.5 text-[13px] tracking-[0.14em] text-[#8A6D48]">
              {WEDDING.date.fullFormatted} · {WEDDING.venue.city}
            </p>
          </div>
        </div>

        {/* Functional Utility Actions */}
        <div className="mx-auto mt-8 flex max-w-[360px] flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={downloadWeddingCalendar}
            className="font-serif-royal inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DEC9A2] bg-[#FFFCF6] px-4 py-2 text-[14px] font-medium text-[#644927] transition-colors hover:bg-[#F5EBDA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-[#A9823C]" />
            <span>Save Date</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="font-serif-royal inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DEC9A2] bg-[#FFFCF6] px-4 py-2 text-[14px] font-medium text-[#644927] transition-colors hover:bg-[#F5EBDA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            {shareFeedback ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#6B8456]" />
                <span>{shareFeedback}</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5 text-[#A9823C]" />
                <span>Share</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReplayEnvelope}
            className="font-serif-royal inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#DEC9A2] bg-[#FFFCF6] px-4 py-2 text-[14px] font-medium text-[#644927] transition-colors hover:bg-[#F5EBDA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#A9823C]" />
            <span>Replay Seal</span>
          </button>
        </div>

        {/* Optional Custom Song Loader for the Bismillah Vocal MP3 */}
        <div className="mt-6 flex flex-col items-center gap-1.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            onChange={handlePickSong}
            className="hidden"
            aria-label="Choose custom background song audio file"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="font-serif-royal inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded px-2.5 text-[13px] italic text-[#8D714B] underline decoration-[#D8C090] underline-offset-4 transition-colors hover:text-[#5B4326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          >
            <Music className="h-3.5 w-3.5" />
            <span>
              {audioInfo.hasCustomTrack
                ? `Playing: ${audioInfo.trackName}`
                : 'Load your Bismillah vocal MP3'}
            </span>
          </button>
          {audioInfo.hasCustomTrack && (
            <button
              type="button"
              onClick={() => nasheedAudio.clearCustomTrack()}
              className="font-serif-royal cursor-pointer text-[12px] text-[#9A7E58] hover:text-[#5B4326]"
            >
              Switch back to built-in melody
            </button>
          )}
        </div>

        {/* Sacred Bismillah closing whisper */}
        <div className="mt-8 space-y-1 text-[#92764F]">
          <p className="font-arabic text-[18px] text-[#A88342]" dir="rtl" lang="ar">
            {WEDDING.arabicBismillah}
          </p>
          <p className="font-serif-royal text-[12px] italic tracking-wide">
            {WEDDING.songLyricHint}
          </p>
        </div>
      </div>
    </footer>
  );
}
