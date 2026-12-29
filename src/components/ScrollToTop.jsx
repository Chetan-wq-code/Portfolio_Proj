import React, { useEffect, useState } from 'react';

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > 360);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, scrollY / docHeight) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <div
      className={`fixed bottom-7 right-7 z-[60] transition-all duration-300 ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-4 scale-75 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="group relative w-14 h-14 rounded-full bg-[#1a0b2e]/95 backdrop-blur-md text-white shadow-[0_0_25px_rgba(113,39,186,0.45)] flex items-center justify-center hover:scale-110 active:scale-95 transition-transform cursor-pointer border border-[#a362ff]/25"
      >
        <svg
          className="absolute inset-0 w-full h-full -rotate-90"
          viewBox="0 0 52 52"
          aria-hidden="true"
        >
          <circle
            cx="26"
            cy="26"
            r={RADIUS}
            fill="none"
            stroke="rgba(163, 98, 255, 0.2)"
            strokeWidth="2.5"
          />
          <circle
            cx="26"
            cy="26"
            r={RADIUS}
            fill="none"
            stroke="url(#scrollRingGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
          />
          <defs>
            <linearGradient
              id="scrollRingGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#7127ba" />
              <stop offset="100%" stopColor="#a362ff" />
            </linearGradient>
          </defs>
        </svg>
        <span className="relative text-lg font-bold text-[#a362ff] group-hover:-translate-y-0.5 transition-transform">
          ↑
        </span>
      </button>
    </div>
  );
};

export default ScrollToTop;
