import { useRef, useState, useCallback, type PointerEvent } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  beforeLabel = 'Before',
  afterLabel = 'After',
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <div className="select-none">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-[4/3] sm:aspect-square lg:aspect-[5/4] overflow-hidden rounded-xl bg-slate-200 cursor-ew-resize touch-none border border-slate-200"
      >
        {/* After image (full width base) */}
        <SafeImage
          src={afterSrc}
          alt={afterAlt}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Before image clipped to left side */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage
            src={beforeSrc}
            alt={beforeAlt}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Contrast scrim labels */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 bg-slate-900/75 text-white text-xs font-medium px-2.5 py-1 rounded-md backdrop-blur-xs">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-3.5 right-3.5 bg-brand-700/85 text-white text-xs font-medium px-2.5 py-1 rounded-md backdrop-blur-xs">
          {afterLabel}
        </span>

        {/* Divider line and drag handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-sm"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-slate-900 shadow-md flex items-center justify-center border border-slate-200">
            <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Accessible range slider fallback below the image */}
      <div className="mt-3 flex items-center justify-between gap-4">
        <span className="text-xs text-slate-500">Drag image or slider to compare</span>
        <label className="sr-only" htmlFor="compare-range">
          Compare before and after photo
        </label>
        <input
          id="compare-range"
          type="range"
          min={4}
          max={96}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-36 accent-brand-600 cursor-pointer"
        />
      </div>
    </div>
  );
}
