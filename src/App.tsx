import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortraitShowcase } from './components/PortraitShowcase';
import { CinemaReels } from './components/CinemaReels';
import { BirthdayMilestone } from './components/BirthdayMilestone';

export default function App() {
  const [surpriseSignal, setSurpriseSignal] = useState(0);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  const triggerBirthdaySurprise = () => {
    setSurpriseSignal((n) => n + 1);
    const el = document.getElementById('her-day');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080708] text-[#F5EFEA]">
      <Navbar onTriggerSurprise={triggerBirthdaySurprise} />

      <main>
        <HeroSection onCelebrateClick={triggerBirthdaySurprise} />

        {/* Warm Personal Divider */}
        <div
          aria-hidden="true"
          className="border-b border-[#F5EFEA]/10 bg-[#120F10] py-3 px-4 overflow-hidden"
        >
          <p className="text-center text-xs tracking-wide text-[#F5EFEA]/55 whitespace-nowrap truncate">
            For Mrs. Muturi · Happy Turnings · Today is all about you
          </p>
        </div>

        <PortraitShowcase />
        <CinemaReels />
        <BirthdayMilestone surpriseSignal={surpriseSignal} />
      </main>

      <footer className="py-10 px-4 sm:px-6 lg:px-8 bg-[#080708]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5EFEA]/50">
          <p className="font-editorial text-base text-[#F5EFEA]/80">
            Angie wangu
          </p>
          <p>Nakupenda sana kamama ❤️</p>
        </div>
      </footer>
    </div>
  );
}
