import React from 'react';
import { usePortfolio } from '../../context/usePortfolio';

const Hero = () => {
  const { data } = usePortfolio();
  const { profile } = data;
  const displayName = profile.displayName || profile.name;

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-28 pb-20 bg-[#11071f] text-white relative overflow-hidden">
      {/* Main atmospheric radial purple glow behind hero avatar */}
      <div className="cosmic-radial-glow animate-pulse-orb absolute top-14 left-1/2 -translate-x-1/2 md:-translate-x-[82%] w-[440px] h-[440px] rounded-full pointer-events-none opacity-85" />
      <div className="cosmic-radial-glow animate-float-reverse absolute bottom-0 right-[-80px] w-[420px] h-[420px] rounded-full pointer-events-none opacity-35" />

      <div className="max-w-5xl w-full mx-auto relative z-10">
        {/* Top signature composition: Avatar + Arrow + Tagline */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 mb-14 md:mb-16">
          {/* Avatar with purple radial halo */}
          <div
            className="animate-fade-up relative shrink-0"
            style={{ animationDelay: '60ms' }}
          >
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(163,98,255,0.45)_0%,rgba(113,39,186,0.22)_45%,transparent_72%)] blur-md" />
              <img
                src={profile.avatarUrl || '/profile.jpeg'}
                alt={`${displayName} profile`}
                className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full object-cover border-2 border-[#a362ff]/50 shadow-[0_0_50px_rgba(118,60,172,0.55)]"
              />
            </div>

            {/* Curved arrow pointing from avatar to "Hello! I Am ..." on desktop */}
            <svg
              className="hidden md:block absolute -top-3 -right-14 w-24 h-20 text-white/80 pointer-events-none"
              viewBox="0 0 110 90"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 72C26 30 58 18 96 22"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M14 60L11 73L24 69"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Greeting & signature headline */}
          <div className="text-center md:text-left md:pt-4 space-y-5">
            <p
              className="animate-fade-up font-display text-lg text-white/95 tracking-wide md:ml-4"
              style={{ animationDelay: '150ms' }}
            >
              Hello! I Am{' '}
              <span className="text-[#a362ff]">{displayName}</span>
            </p>

            <div
              className="animate-fade-up"
              style={{ animationDelay: '240ms' }}
            >
              <p className="font-display text-sm sm:text-base text-white/90 mb-1">
                A Developer who
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-[46px] leading-[1.2] text-white">
                Builds digital experiences
                <br />
                that make a{' '}
                <span className="relative inline-block text-[#a362ff] px-2">
                  difference
                  <svg
                    className="absolute -inset-x-1 -inset-y-1 w-[calc(100%+8px)] h-[calc(100%+8px)] pointer-events-none"
                    viewBox="0 0 220 70"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <ellipse
                      cx="110"
                      cy="36"
                      rx="105"
                      ry="28"
                      stroke="rgba(255,255,255,0.8)"
                      strokeWidth="1.5"
                      transform="rotate(-3 110 36)"
                    />
                  </svg>
                </span>
                ...
              </h2>
              <p className="font-display text-xs text-white/60 mt-3">
                Because great code should feel effortless to use.
              </p>
            </div>
          </div>
        </div>

        {/* Lower Figma Hero Typography: Role + Bio + CTAs */}
        <div
          className="animate-fade-up text-center md:text-left max-w-3xl"
          style={{ animationDelay: '340ms' }}
        >
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-4">
            {profile.title}
            <span className="animate-cursor-blink inline-block text-[#a362ff] ml-1">
              |
            </span>
          </h1>
          <p className="font-display text-base sm:text-lg text-white/80 leading-relaxed mb-9 max-w-2xl">
            {profile.bio}
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href="#projects"
              className="btn-shine px-7 py-3.5 rounded-xl bg-[#4f228d] hover:bg-[#693b93] border border-[#a362ff]/50 text-white text-sm font-semibold tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(113,39,186,0.45)] hover:-translate-y-0.5"
            >
              View Projects
            </a>
            <a
              href="#resume"
              className="px-7 py-3.5 rounded-xl bg-[#2c1250]/80 hover:bg-[#38126d] border border-[#693b93] text-[#ccd6f6] text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
            >
              View Resume
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-xl border border-white/15 hover:border-[#a362ff]/50 hover:bg-white/5 text-white/90 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="animate-scroll-bounce absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 hover:text-[#a362ff] transition-colors"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
          Scroll
        </span>
        <span className="text-base leading-none">↓</span>
      </a>
    </section>
  );
};

export default Hero;
