import { useEffect, useRef } from 'react';
import { PREVIEW_MAPS } from '../data/content';
import { SafeImage } from './SafeImage';

const SPEED_PX_PER_SEC = 42;

export function MapCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstHalfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const firstHalf = firstHalfRef.current;
    if (!track || !firstHalf) return;

    let offset = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const loopWidth = firstHalf.getBoundingClientRect().width;
      if (loopWidth > 0) {
        offset += SPEED_PX_PER_SEC * dt;
        if (offset >= loopWidth) {
          offset -= loopWidth;
        }
        track.style.transform = `translate3d(-${offset.toFixed(2)}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden py-2 select-none pointer-events-none"
      role="region"
      aria-label="Muestras de mapas visuales"
    >
      <div
        ref={trackRef}
        className="flex w-max will-change-transform"
        style={{ transform: 'translate3d(0px, 0, 0)' }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            ref={copy === 0 ? firstHalfRef : undefined}
            aria-hidden={copy === 1 ? true : undefined}
            className="flex shrink-0 gap-1 pr-1"
          >
            {PREVIEW_MAPS.map((map, idx) => (
              <div
                key={`${copy}-${map.url}-${idx}`}
                className="shrink-0 w-[68vw] max-w-[260px] sm:w-[245px] md:w-[260px] aspect-[210/297] rounded-lg overflow-hidden bg-white shadow-[0_6px_18px_rgba(15,43,70,0.08)]"
              >
                <SafeImage
                  src={map.url}
                  alt={copy === 0 ? map.alt : ''}
                  width={520}
                  height={735}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  fallbackLabel={map.label}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
