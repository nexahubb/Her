import { useEffect, useRef, useState } from 'react';
import { Disc3, Pause, Play, SkipForward } from 'lucide-react';
import { BIEN_PLAYLIST } from '../data/mediaCollection';

export function MusicBanner() {
  // Always start on Track 0 ("Sura Yako") when the site opens
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const shouldPlayRef = useRef(false);

  const currentTrack = BIEN_PLAYLIST[trackIndex];

  const playTrackByIndex = async (idx: number) => {
    const audio = audioRef.current;
    const track = BIEN_PLAYLIST[idx];
    if (!audio || !track) return;

    shouldPlayRef.current = true;
    setTrackIndex(idx);
    setProgress(0);

    if (audio.dataset.trackId !== track.id) {
      audio.src = track.audioUrl;
      audio.dataset.trackId = track.id;
      audio.load();
    } else {
      audio.currentTime = 0;
    }

    audio.volume = 0.85;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      shouldPlayRef.current = false;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    shouldPlayRef.current = true;
    if (audio.dataset.trackId !== currentTrack.id) {
      audio.src = currentTrack.audioUrl;
      audio.dataset.trackId = currentTrack.id;
      audio.load();
    }
    audio.volume = 0.85;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleNextTrack = () => {
    const nextIdx = (trackIndex + 1) % BIEN_PLAYLIST.length;
    void playTrackByIndex(nextIdx);
  };

  const handleSelectTrack = (idx: number) => {
    void playTrackByIndex(idx);
  };

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 p-3.5 sm:p-4 ${
        isPlaying
          ? 'border-[#E8C27A]/60 bg-[#181214] shadow-[0_0_24px_rgba(232,194,122,0.14)]'
          : 'border-[#F5EFEA]/15 bg-[#120F10] hover:border-[#E8C27A]/45'
      }`}
    >
      {/* 100% local HTML5 audio player — plays directly from bundled assets */}
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        data-track-id={currentTrack.id}
        preload="auto"
        playsInline
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration > 0) {
            setProgress((el.currentTime / el.duration) * 100);
          }
        }}
        onEnded={() => {
          const nextIdx = (trackIndex + 1) % BIEN_PLAYLIST.length;
          void playTrackByIndex(nextIdx);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => {
          if (!shouldPlayRef.current) {
            setIsPlaying(false);
          }
        }}
      />

      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-10 h-10 rounded-full bg-[#080708] border border-[#D8A48F]/40 flex items-center justify-center shrink-0 ${
              isPlaying ? 'animate-spin' : ''
            }`}
            style={isPlaying ? { animationDuration: '5s' } : undefined}
          >
            <Disc3 className="w-5 h-5 text-[#D8A48F]" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#D8A48F] tracking-wide truncate">
              {isPlaying
                ? `Playing ${trackIndex + 1}/${BIEN_PLAYLIST.length} · Autoplay`
                : 'Press play · Starts with Sura Yako'}
            </p>
            <p className="text-sm font-semibold text-[#F5EFEA] truncate">
              {currentTrack.title} — {currentTrack.artist}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D8A48F] text-[#080708] text-xs font-bold hover:bg-[#E5B8A6] active:scale-95 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFEA]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNextTrack}
            aria-label="Next song"
            title="Next song"
            className="w-9 h-9 rounded-xl border border-[#F5EFEA]/15 bg-[#080708]/70 flex items-center justify-center text-[#F5EFEA]/80 hover:border-[#D8A48F]/60 hover:text-[#F5EFEA] active:scale-90 transition-all cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Subtle track selector + progress hairline */}
      <div className="mt-3 space-y-2">
        <div className="h-1 w-full rounded-full bg-[#F5EFEA]/10 overflow-hidden">
          <div
            className="h-full bg-[#D8A48F] transition-[width] duration-200"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {BIEN_PLAYLIST.map((track, idx) => {
            const active = idx === trackIndex;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => handleSelectTrack(idx)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#D8A48F]/20 text-[#E8C27A] border border-[#E8C27A]/40'
                    : 'text-[#F5EFEA]/55 hover:text-[#F5EFEA]/90 border border-transparent'
                }`}
              >
                {track.title.replace(' (feat. Ayra Starr)', '')}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
