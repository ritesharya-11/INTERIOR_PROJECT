import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  title = 'Spatial Transformation',
  description = '',
  beforeLabel = 'Before Fit-Out',
  afterLabel = 'After Completion',
}) {
  const [position, setPosition] = useState(52);

  if (!beforeImage || !afterImage) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          {title && <h3 className="font-heading text-2xl sm:text-3xl text-[#1E1B18]">{title}</h3>}
          {description && <p className="text-xs sm:text-sm text-[#5C534A] mt-1 max-w-2xl">{description}</p>}
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#B8924A] font-medium">
          Drag Slider to Compare
        </span>
      </div>

      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[540px] overflow-hidden border border-[#1E1B18]/15 bg-[#171411] select-none group">
        {/* After Image (Full Base Layer) */}
        <img
          src={afterImage}
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Before Image (Clipped Left Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 px-2 sm:px-3 py-1 bg-[#171411]/85 text-[#FAF8F5] border border-white/20 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.2em] pointer-events-none">
          {beforeLabel}
        </span>
        <span className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10 px-2 sm:px-3 py-1 bg-[#FAF8F5]/92 text-[#1E1B18] border border-[#B8924A]/50 text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.2em] pointer-events-none">
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 z-10 w-[2px] bg-[#C9A45C] shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 sm:w-10 sm:h-10 bg-[#171411] border border-[#C9A45C] text-[#C9A45C] flex items-center justify-center shadow-xl">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Accessible Full-Area Range Input */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={`Compare ${beforeLabel} and ${afterLabel}`}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 z-20 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}
