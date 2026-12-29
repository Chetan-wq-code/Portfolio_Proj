import React, { useEffect, useState } from 'react';
import { usePortfolio } from '../context/usePortfolio';

const Preloader = ({ onDone }) => {
  const { data } = usePortfolio();
  const fullName = (data.profile.name || 'Chetan Devalatkar').trim();
  const parts = fullName.split(/\s+/);
  const firstName = parts[0] || 'Chetan';
  const lastName = parts.slice(1).join(' ');

  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const exitDelay = prefersReduced ? 350 : 1750;
    const doneDelay = prefersReduced ? 550 : 2350;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = setTimeout(() => setExiting(true), exitDelay);
    const doneTimer = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onDone?.();
    }, doneDelay);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onDone]);

  return (
    <div
      role="status"
      aria-label={`Loading ${fullName}`}
      className={`fixed inset-0 z-[100] bg-[#11071f] flex flex-col items-center justify-center px-6 overflow-hidden transition-all duration-700 ease-out ${
        exiting
          ? 'opacity-0 -translate-y-6 pointer-events-none'
          : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Subtle purple ambient glow */}
      <div className="cosmic-radial-glow animate-pulse-orb absolute w-[480px] h-[480px] rounded-full opacity-75 pointer-events-none" />
      <div className="bg-dot-grid absolute inset-0 opacity-25 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Monogram emblem */}
        <div
          className="animate-fade-up w-14 h-14 mb-6 rounded-2xl bg-[#2c1250]/90 border border-[#a362ff]/50 flex items-center justify-center shadow-[0_0_32px_rgba(163,98,255,0.45)]"
          style={{ animationDelay: '50ms' }}
        >
          <span className="font-display text-2xl text-white">
            {firstName.slice(0, 1).toUpperCase()}
          </span>
        </div>

        {/* Full Name */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide leading-tight">
          <span
            className="animate-fade-up inline-block text-white"
            style={{ animationDelay: '180ms' }}
          >
            {firstName}
          </span>
          {lastName && (
            <>
              {' '}
              <span
                className="animate-fade-up inline-block text-[#a362ff] drop-shadow-[0_0_24px_rgba(163,98,255,0.5)]"
                style={{ animationDelay: '340ms' }}
              >
                {lastName}
              </span>
            </>
          )}
        </h1>

        {/* Loading bar */}
        <div className="mt-8 w-48 sm:w-60 h-[3px] rounded-full bg-[#2c1250] overflow-hidden border border-[#4f228d]/40">
          <div className="animate-preloader-bar h-full rounded-full bg-gradient-to-r from-[#4f228d] via-[#a362ff] to-[#6ebff4]" />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
