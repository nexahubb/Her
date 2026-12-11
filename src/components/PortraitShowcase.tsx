import { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem, PhotoShape } from '../data/mediaCollection';

const SHAPE_CLASSES: Record<PhotoShape, string> = {
  portrait: 'rounded-3xl aspect-[2/3]',
  arch: 'rounded-t-full rounded-b-2xl aspect-[4/5]',
  leaf: 'rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl aspect-[4/5]',
  pill: 'rounded-full aspect-[4/5]',
  teardrop: 'rounded-tr-[4.5rem] rounded-bl-[4.5rem] rounded-tl-2xl rounded-br-2xl aspect-[4/5]',
  circle: 'rounded-full aspect-square',
  bowl: 'rounded-b-full rounded-t-2xl aspect-[4/5]',
};

export function PortraitShowcase() {
  const [touchedCardId, setTouchedCardId] = useState<string | null>(null);

  const handleCardTouchOrClick = (item: GalleryItem) => {
    setTouchedCardId((prev) => (prev === item.id ? null : item.id));
  };

  return (
    <section id="gallery" className="border-b border-[#F5EFEA]/10 py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs text-[#D8A48F] tracking-wide">
              For Mrs. Muturi
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F5EFEA]">
              Captured moments.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#F5EFEA]/60">
            Touch or hover any photo.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 items-center">
          {GALLERY_ITEMS.map((item) => {
            const isTouched = touchedCardId === item.id;
            const shapeClass = SHAPE_CLASSES[item.shape];

            return (
              <article
                key={item.id}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)] flex flex-col items-center gap-3"
              >
                {/* Touch-first + hover reactive shaped frame */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCardTouchOrClick(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardTouchOrClick(item);
                    }
                  }}
                  aria-pressed={isTouched}
                  className={`group ambient-golden-frame relative w-full max-w-[340px] ${shapeClass} overflow-hidden border bg-[#120F10] cursor-pointer select-none transition-all duration-300 ease-out active:scale-[0.97] ${
                    isTouched
                      ? 'ambient-golden-frame-active border-[#E8C27A] -translate-y-1.5'
                      : 'border-[#F5EFEA]/15 hover:border-[#E8C27A]/75 hover:-translate-y-1'
                  }`}
                >
                  <div className="w-full h-full animate-ken-burns">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      className={`w-full h-full object-cover ${
                        item.imagePosition || 'object-center'
                      } transition-transform duration-500 ease-out ${
                        isTouched ? 'scale-108' : 'group-hover:scale-105'
                      }`}
                    />
                  </div>

                  {/* Ambient golden halo wash on hover / touch */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 pointer-events-none transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_35%,rgba(242,208,138,0.22),transparent_72%)] ${
                      isTouched
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-300 bg-gradient-to-t from-[#080708]/90 via-[#080708]/20 to-transparent ${
                      isTouched
                        ? 'opacity-100'
                        : 'opacity-75 group-hover:opacity-100'
                    }`}
                  />

                  {/* Short title + touch/hover revealed whisper */}
                  <div className="absolute bottom-0 inset-x-0 px-6 pb-6 pt-4 text-center space-y-1">
                    <h3 className="font-editorial text-2xl text-[#F5EFEA]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#F5EFEA]/75">{item.note}</p>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isTouched
                          ? 'max-h-16 opacity-100 pt-1.5'
                          : 'max-h-0 opacity-0 group-hover:max-h-16 group-hover:opacity-100 group-hover:pt-1.5'
                      }`}
                    >
                      <p className="text-xs italic text-[#D8A48F]">
                        “{item.secretCompliment}”
                      </p>
                    </div>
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
