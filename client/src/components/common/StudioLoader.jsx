import { useEffect, useState, useRef } from 'react';

export default function StudioLoader({ isReady, hasError, onComplete }) {
  const [exiting, setExiting] = useState(false);
  const [forceReady, setForceReady] = useState(false);

  const settleTimerRef = useRef(null);
  const exitTimerRef = useRef(null);
  const completedRef = useRef(false);
  const mountTimeRef = useRef(performance.now());

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const effectiveReady = Boolean(isReady || hasError || forceReady);

  // Safety timeout: never lock the screen indefinitely if an upstream request stalls
  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setForceReady(true);
    }, 8000);
    return () => clearTimeout(safetyTimer);
  }, []);

  // Immediate graceful exit if an error occurs on initial bootstrap
  useEffect(() => {
    if (hasError && !completedRef.current) {
      completedRef.current = true;
      setExiting(true);
      exitTimerRef.current = setTimeout(() => {
        onComplete?.();
      }, reducedMotion ? 120 : 380);
    }
  }, [hasError, onComplete, reducedMotion]);

  // Smooth exit synced to real initialization without abrupt flash
  useEffect(() => {
    if (hasError || completedRef.current || !effectiveReady) return undefined;

    if (reducedMotion) {
      completedRef.current = true;
      setExiting(true);
      exitTimerRef.current = setTimeout(() => {
        onComplete?.();
      }, 120);
      return undefined;
    }

    const elapsed = performance.now() - mountTimeRef.current;
    const remainingMinReveal = Math.max(0, 1100 - elapsed);

    settleTimerRef.current = setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      setExiting(true);
      exitTimerRef.current = setTimeout(() => {
        onComplete?.();
      }, 520);
    }, remainingMinReveal);

    return () => {
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
  }, [effectiveReady, hasError, onComplete, reducedMotion]);

  useEffect(() => {
    return () => {
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Prikshita Interiors"
      className={`fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#FAF8F5] text-[#1E1B18] select-none transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 -translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Subtle Warm Linen Radial Depth & Architectural Drafting Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(239, 233, 225, 0.92) 0%, rgba(250, 248, 245, 0.98) 68%), linear-gradient(to right, rgba(30, 27, 24, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 27, 24, 0.032) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        }}
      />

      {/* Four Architectural Drafting Corner Brackets */}
      <span
        aria-hidden="true"
        className="absolute top-5 left-5 sm:top-8 sm:left-8 w-5 h-5 sm:w-7 sm:h-7 border-t border-l border-[#B8924A]/55"
      />
      <span
        aria-hidden="true"
        className="absolute top-5 right-5 sm:top-8 sm:right-8 w-5 h-5 sm:w-7 sm:h-7 border-t border-r border-[#B8924A]/55"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 w-5 h-5 sm:w-7 sm:h-7 border-b border-l border-[#B8924A]/55"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 w-5 h-5 sm:w-7 sm:h-7 border-b border-r border-[#B8924A]/55"
      />

      {/* Centerpiece Elevation Composition */}
      <div className="relative z-10 flex flex-col items-center px-6 max-w-md w-full text-center">
        {/* Architectural Arched Sanctuary Elevation Drawing */}
        <div className="relative w-36 h-36 sm:w-52 sm:h-52 md:w-56 md:h-56 mb-5 sm:mb-7 flex items-center justify-center">
          {/* Warm Sanctuary Light Glow revealed inside arch */}
          <div
            aria-hidden="true"
            className="arch-glow absolute inset-6 rounded-t-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(201, 164, 92, 0.24) 0%, rgba(239, 233, 225, 0.55) 48%, transparent 74%)',
            }}
          />

          <svg
            viewBox="0 0 220 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            {/* Outer Architectural Elevation Frame */}
            <rect
              x="22"
              y="22"
              width="176"
              height="176"
              stroke="#1E1B18"
              strokeOpacity="0.22"
              strokeWidth="1"
              className="arch-draw"
              style={{ '--dash-length': '704', '--draw-duration': '1.05s', '--draw-delay': '0s' }}
            />

            {/* Dimension Extension Marks */}
            <path
              d="M14 22H22M14 198H22M198 22H206M198 198H206M22 14V22M198 14V22M22 198V206M198 198V206"
              stroke="#B8924A"
              strokeOpacity="0.7"
              strokeWidth="1"
              className="arch-draw"
              style={{ '--dash-length': '80', '--draw-duration': '0.6s', '--draw-delay': '0.15s' }}
            />

            {/* Sculpted Cathedral Arch & Niche Walls */}
            <path
              d="M64 176V104C64 78.5949 84.5949 58 110 58C135.405 58 156 78.5949 156 104V176"
              stroke="#B8924A"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="arch-draw"
              style={{ '--dash-length': '320', '--draw-duration': '1.15s', '--draw-delay': '0.1s' }}
            />

            {/* Inner Recessed Arch Line */}
            <path
              d="M74 176V106C74 86.1177 90.1177 70 110 70C129.882 70 146 86.1177 146 106V176"
              stroke="#1E1B18"
              strokeOpacity="0.48"
              strokeWidth="1"
              className="arch-draw"
              style={{ '--dash-length': '270', '--draw-duration': '1.05s', '--draw-delay': '0.28s' }}
            />

            {/* Vertical Muntins & Perspective Floor Horizon */}
            <path
              d="M110 58V94M34 176H186M48 198L64 176M172 198L156 176"
              stroke="#1E1B18"
              strokeOpacity="0.38"
              strokeWidth="1"
              className="arch-draw"
              style={{ '--dash-length': '260', '--draw-duration': '0.9s', '--draw-delay': '0.35s' }}
            />

            {/* Hanging Warm Sanctuary Lantern & Minimal Plinth */}
            <path
              d="M103 95H117L119 102V118L115 123H105L101 118V102L103 95Z"
              stroke="#B8924A"
              strokeWidth="1.35"
              strokeLinejoin="round"
              fill="rgba(201, 164, 92, 0.14)"
              className="arch-draw"
              style={{ '--dash-length': '110', '--draw-duration': '0.8s', '--draw-delay': '0.45s' }}
            />
            <path
              d="M90 176V162H130V176"
              stroke="#1E1B18"
              strokeWidth="1.15"
              className="arch-draw"
              style={{ '--dash-length': '80', '--draw-duration': '0.65s', '--draw-delay': '0.52s' }}
            />

            {/* Subtle Warm Light Dot inside Lantern */}
            <circle
              cx="110"
              cy="110"
              r="2.5"
              fill="#C9A45C"
              className="arch-glow"
            />
          </svg>
        </div>

        {/* Studio Typography Lockup */}
        <div className="arch-rise space-y-2" style={{ '--rise-delay': '0.15s' }}>
          <p className="text-[9px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.32em] text-[#B8924A] font-medium">
            Curating Unique, Luxury Experiences
          </p>
          <h1 className="font-heading text-2xl sm:text-4xl md:text-[2.6rem] font-normal tracking-[0.11em] sm:tracking-[0.14em] uppercase text-[#1E1B18] leading-none">
            Prikshita Interiors
          </h1>
        </div>
      </div>
    </div>
  );
}
