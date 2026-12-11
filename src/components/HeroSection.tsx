import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Heart } from 'lucide-react';
import { HERO_REELS } from '../data/mediaCollection';
import { MusicBanner } from './MusicBanner';

interface HeroSectionProps {
  onCelebrateClick: () => void;
}

export function HeroSection({ onCelebrateClick }: HeroSectionProps) {
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const activeReel = HERO_REELS[activeReelIndex];
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const ensurePlay = () => {
      const vid = heroVideoRef.current;
      if (!vid) return;
      vid.playbackRate = activeReel.id === 'hero-nostalgic' ? 0.9 : 0.92;
      if (vid.ended) {
        vid.currentTime = 0;
      }
      if (vid.paused) {
        vid.play().catch(() => undefined);
      }
    };

    ensurePlay();

    const onVisible = () => {
      if (!document.hidden) ensurePlay();
    };

    const heartbeat = window.setInterval(ensurePlay, 1800);

    window.addEventListener('scroll', ensurePlay, { passive: true });
    window.addEventListener('pageshow', ensurePlay);
    window.addEventListener('focus', ensurePlay);
    window.addEventListener('touchstart', ensurePlay, { passive: true });
    window.addEventListener('pointerdown', ensurePlay, { passive: true });
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      window.clearInterval(heartbeat);
      window.removeEventListener('scroll', ensurePlay);
      window.removeEventListener('pageshow', ensurePlay);
      window.removeEventListener('focus', ensurePlay);
      window.removeEventListener('touchstart', ensurePlay);
      window.removeEventListener('pointerdown', ensurePlay);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [activeReel.id]);

  return (
    <section
      id="top"
      className="relative border-b border-[#F5EFEA]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-14 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-7 py-2">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs text-[#D8A48F] tracking-wide">
                <span>For Mrs. Muturi</span>
                <span aria-hidden="true">·</span>
                <span>Happy Turnings</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.06] text-[#F5EFEA] text-balance max-w-xl">
                Happy Turnings, Angelah.
              </h1>

              <p className="text-base sm:text-lg text-[#F5EFEA]/75 leading-relaxed max-w-md">
                Today is all about you—your smile, your glow, and everything
                good ahead of you.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onCelebrateClick}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D8A48F] text-[#080708] text-sm font-semibold hover:bg-[#E5B8A6] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFEA]"
                >
                  <span>Birthday Surprise</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="max-w-md pt-1">
                <MusicBanner />
              </div>
            </div>

            {/* Interactive Hero Moment Switcher */}
            <div className="pt-5 border-t border-[#F5EFEA]/10 space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-[#F5EFEA]/55">
                <Heart className="w-3.5 h-3.5 text-[#D8A48F]" aria-hidden="true" />
                <span>Tap a clip</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#120F10] border border-[#F5EFEA]/10 rounded-lg w-fit">
                {HERO_REELS.map((reel, idx) => {
                  const active = idx === activeReelIndex;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveReelIndex(idx)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A48F] ${
                        active
                          ? 'bg-[#D8A48F] text-[#080708]'
                          : 'text-[#F5EFEA]/70 hover:text-[#F5EFEA]'
                      }`}
                    >
                      {reel.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Split Visual Container */}
          <div className="lg:col-span-5 flex">
            <motion.div
              key={activeReel.id}
              initial={{ opacity: 0.7, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="group ambient-golden-frame relative w-full min-h-[420px] lg:min-h-[520px] rounded-3xl overflow-hidden border border-[#F5EFEA]/15 hover:border-[#E8C27A]/70 bg-[#120F10]"
            >
              <video
                ref={heroVideoRef}
                key={activeReel.videoUrl}
                src={activeReel.videoUrl}
                poster={activeReel.posterUrl}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                onLoadedMetadata={(e) => {
                  e.currentTarget.playbackRate =
                    activeReel.id === 'hero-nostalgic' ? 0.9 : 0.92;
                  e.currentTarget.play().catch(() => undefined);
                }}
                onPause={(e) => {
                  e.currentTarget.play().catch(() => undefined);
                }}
                onEnded={(e) => {
                  e.currentTarget.currentTime = 0;
                  e.currentTarget.play().catch(() => undefined);
                }}
                onStalled={(e) => {
                  e.currentTarget.play().catch(() => undefined);
                }}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_35%,rgba(242,208,138,0.18),transparent_72%)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080708]/80 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 text-center space-y-1">
                <p className="text-xs text-[#D8A48F]">{activeReel.label}</p>
                <p className="font-editorial text-xl sm:text-2xl italic text-[#F5EFEA]">
                  “{activeReel.caption}”
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
