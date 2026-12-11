import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { CINEMA_REELS } from '../data/mediaCollection';

export function CinemaReels() {
  const [pausedMap, setPausedMap] = useState<Record<string, boolean>>({});
  const [touchedReelId, setTouchedReelId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const pausedMapRef = useRef<Record<string, boolean>>({});

  useEffect(() => {
    pausedMapRef.current = pausedMap;
  }, [pausedMap]);

  useEffect(() => {
    const playAllActive = (forceResetPaused = false) => {
      if (forceResetPaused) {
        pausedMapRef.current = {};
        setPausedMap({});
      }
      CINEMA_REELS.forEach((reel) => {
        const el = videoRefs.current[reel.id];
        if (!el) return;
        if (reel.playbackRate) {
          el.playbackRate = reel.playbackRate;
        }
        if (forceResetPaused || !pausedMapRef.current[reel.id]) {
          if (el.paused) {
            el.play().catch(() => undefined);
          }
        }
      });
    };

    playAllActive(false);

    let leftTop = false;
    const handleScroll = () => {
      if (window.scrollY > 180) {
        leftTop = true;
      } else if (leftTop && window.scrollY <= 24) {
        leftTop = false;
        playAllActive(true);
      } else {
        playAllActive(false);
      }
    };

    const handlePageShow = () => playAllActive(true);

    const handleVisible = () => {
      if (!document.hidden) {
        playAllActive(false);
      }
    };

    const handleWake = () => playAllActive(false);
    const heartbeat = window.setInterval(() => playAllActive(false), 1800);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pageshow', handlePageShow);
    window.addEventListener('focus', handleWake);
    window.addEventListener('touchstart', handleWake, { passive: true });
    window.addEventListener('pointerdown', handleWake, { passive: true });
    document.addEventListener('visibilitychange', handleVisible);

    return () => {
      window.clearInterval(heartbeat);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('focus', handleWake);
      window.removeEventListener('touchstart', handleWake);
      window.removeEventListener('pointerdown', handleWake);
      document.removeEventListener('visibilitychange', handleVisible);
    };
  }, []);

  const togglePlay = (id: string) => {
    const vid = videoRefs.current[id];
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => undefined);
      setPausedMap((prev) => ({ ...prev, [id]: false }));
    } else {
      vid.pause();
      setPausedMap((prev) => ({ ...prev, [id]: true }));
    }
  };

  return (
    <section id="cinema" className="border-b border-[#F5EFEA]/10 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs text-[#D8A48F] tracking-wide">Video Reels</p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F5EFEA]">
              Moments in motion.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#F5EFEA]/60">
            Edited cuts made from my favorite parts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CINEMA_REELS.map((reel, idx) => {
            const isPaused = Boolean(pausedMap[reel.id]);
            const isFeatured = idx === 0;
            const isTouched = touchedReelId === reel.id;

            return (
              <article
                key={reel.id}
                onClick={() =>
                  setTouchedReelId((prev) => (prev === reel.id ? null : reel.id))
                }
                className={`group ambient-golden-frame rounded-2xl border transition-all duration-300 bg-[#120F10] overflow-hidden flex flex-col cursor-pointer ${
                  isTouched
                    ? 'ambient-golden-frame-active border-[#E8C27A]/80 -translate-y-1'
                    : reel.isNostalgic
                      ? 'border-[#D8A48F]/45 hover:border-[#E8C27A]/75 hover:-translate-y-1'
                      : 'border-[#F5EFEA]/10 hover:border-[#E8C27A]/70 hover:-translate-y-1'
                } ${isFeatured ? 'md:col-span-2 md:max-w-xl md:mx-auto w-full' : ''}`}
              >
                <div className="relative w-full overflow-hidden bg-[#080708] aspect-[4/5]">
                  <video
                    ref={(el) => {
                      videoRefs.current[reel.id] = el;
                      if (el && reel.playbackRate) {
                        el.playbackRate = reel.playbackRate;
                      }
                    }}
                    data-reel-id={reel.id}
                    src={reel.videoUrl}
                    poster={reel.posterUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    onLoadedMetadata={(e) => {
                      if (reel.playbackRate) {
                        e.currentTarget.playbackRate = reel.playbackRate;
                      }
                      if (!pausedMapRef.current[reel.id]) {
                        e.currentTarget.play().catch(() => undefined);
                      }
                    }}
                    onPause={(e) => {
                      if (!pausedMapRef.current[reel.id]) {
                        e.currentTarget.play().catch(() => undefined);
                      }
                    }}
                    onEnded={(e) => {
                      e.currentTarget.currentTime = 0;
                      if (!pausedMapRef.current[reel.id]) {
                        e.currentTarget.play().catch(() => undefined);
                      }
                    }}
                    onStalled={(e) => {
                      if (!pausedMapRef.current[reel.id]) {
                        e.currentTarget.play().catch(() => undefined);
                      }
                    }}
                    className={`w-full h-full object-cover object-center transition-transform duration-500 ${
                      isTouched ? 'scale-[1.03]' : 'group-hover:scale-[1.02]'
                    }`}
                  />

                  {/* Ambient golden halo wash on hover / touch */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 pointer-events-none transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_35%,rgba(242,208,138,0.20),transparent_72%)] ${
                      isTouched
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080708]/80 via-transparent to-transparent pointer-events-none"
                  />

                  <div className="absolute top-3.5 right-3.5 flex items-center">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlay(reel.id);
                      }}
                      aria-label={isPaused ? `Play ${reel.title}` : `Pause ${reel.title}`}
                      className="w-9 h-9 rounded-full bg-[#080708]/25 backdrop-blur-sm border border-[#F5EFEA]/15 flex items-center justify-center text-[#F5EFEA]/75 hover:bg-[#080708]/45 hover:text-[#F5EFEA] hover:border-[#D8A48F]/60 active:scale-90 transition-all cursor-pointer"
                    >
                      {isPaused ? (
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                    <p className="text-xs text-[#D8A48F] tabular-nums">
                      {reel.index} · {reel.mood}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5EFEA]">
                      {reel.title}
                    </h3>
                    <p className="text-xs text-[#F5EFEA]/75">{reel.personalNote}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
