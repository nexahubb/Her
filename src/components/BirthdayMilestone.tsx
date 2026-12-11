import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Gift } from 'lucide-react';

interface BirthdayMilestoneProps {
  surpriseSignal: number;
}

export function BirthdayMilestone({ surpriseSignal }: BirthdayMilestoneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef<(() => void) | null>(null);
  const [celebrated, setCelebrated] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width));
      canvas.height = Math.max(1, Math.floor(rect.height));
    };
    resize();
    window.addEventListener('resize', resize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      isBurst: boolean;
      color: string;
    }

    const palette = ['rgba(216,164,143,', 'rgba(245,239,234,', 'rgba(157,68,82,'];
    const particles: Particle[] = Array.from({ length: 30 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.15 - Math.random() * 0.35,
      radius: 1 + Math.random() * 2,
      alpha: 0.15 + Math.random() * 0.45,
      isBurst: false,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    burstRef.current = () => {
      const cx = canvas.width * 0.5;
      const cy = canvas.height * 0.45;
      for (let i = 0; i < 48; i++) {
        const angle = (Math.PI * 2 * i) / 48 + Math.random() * 0.2;
        const speed = 1.6 + Math.random() * 3.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          radius: 1.5 + Math.random() * 2.5,
          alpha: 0.9,
          isBurst: true,
          color: palette[i % palette.length],
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.isBurst) {
          p.vy += 0.035;
          p.vx *= 0.985;
          p.alpha -= 0.011;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
        } else {
          if (p.y < -10) p.y = canvas.height + 10;
          if (p.x < -10) p.x = canvas.width + 10;
          if (p.x > canvas.width + 10) p.x = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.max(0, p.alpha)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (surpriseSignal > 0) {
      setCelebrated(true);
      burstRef.current?.();
    }
  }, [surpriseSignal]);

  const handleOpenSurprise = () => {
    setCelebrated(true);
    burstRef.current?.();
  };

  return (
    <section
      id="her-day"
      className="relative overflow-hidden border-b border-[#F5EFEA]/10 py-16 lg:py-24 bg-gradient-to-b from-[#080708] via-[#120D0F] to-[#080708]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto space-y-5"
        >
          <p className="text-xs text-[#D8A48F] tracking-wide">Happy Turnings</p>

          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F5EFEA] leading-[1.06] text-balance">
            Today is all about you.
          </h2>

          <p className="text-base sm:text-lg text-[#F5EFEA]/85 leading-relaxed">
            Wishing you endless laughter, soft moments, deep peace, and
            everything good your heart asks for. You deserve every ounce of joy
            today brings—may this new year wrap you in warmth, love, and bright
            days ahead, because you make life feel sweeter just by being you.
          </p>

          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={handleOpenSurprise}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#D8A48F] text-[#080708] text-sm font-semibold hover:bg-[#E5B8A6] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFEA]"
            >
              <Gift className="w-4 h-4" aria-hidden="true" />
              <span>{celebrated ? 'Celebrate Again' : 'Open Surprise'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
