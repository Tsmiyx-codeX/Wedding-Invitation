import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { nasheedAudio } from '../lib/nasheedAudio';

interface AudioFloatingButtonProps {
  visible: boolean;
}

export function AudioFloatingButton({ visible }: AudioFloatingButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return nasheedAudio.subscribe((state) => {
      setIsPlaying(state.isPlaying);
    });
  }, []);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 mx-auto flex w-full max-w-[460px] justify-end px-4">
      <button
        type="button"
        onClick={() => nasheedAudio.toggle()}
        aria-label={
          isPlaying
            ? 'Pause Bismillah background music'
            : 'Play Bismillah background music'
        }
        title={isPlaying ? 'Pause music' : 'Play Bismillah music'}
        className="pointer-events-auto relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#F5E7C6] bg-gradient-to-br from-[#DFC07D] via-[#C69B4A] to-[#A67B2F] text-[#FFFDF7] shadow-[0_6px_20px_rgba(128,94,38,0.34),inset_0_1px_2px_rgba(255,255,255,0.65)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6726] focus-visible:ring-offset-2"
      >
        {isPlaying ? (
          <Pause className="h-[18px] w-[18px] fill-current stroke-[1.5]" />
        ) : (
          <Play className="ml-0.5 h-[18px] w-[18px] fill-current stroke-[1.5]" />
        )}
      </button>
    </div>
  );
}
