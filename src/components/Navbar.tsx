interface NavbarProps {
  onTriggerSurprise: () => void;
}

export function Navbar({ onTriggerSurprise }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#F5EFEA]/10 bg-[#080708]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-editorial text-xl sm:text-2xl font-medium tracking-tight text-[#F5EFEA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8A48F] rounded"
        >
          For Angelah
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F5EFEA]/70"
        >
          <a
            href="#gallery"
            className="hover:text-[#F5EFEA] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Photographs
          </a>
          <a
            href="#cinema"
            className="hover:text-[#F5EFEA] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Moments
          </a>
          <a
            href="#her-day"
            className="hover:text-[#F5EFEA] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Celebrate
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onTriggerSurprise}
            className="px-4 py-2 rounded-lg bg-[#D8A48F] text-[#080708] text-xs sm:text-sm font-semibold hover:bg-[#E5B8A6] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFEA]"
          >
            Birthday Surprise
          </button>
        </div>
      </div>
    </header>
  );
}
