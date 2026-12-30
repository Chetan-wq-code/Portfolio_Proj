import React from 'react';
import { usePortfolio } from '../context/usePortfolio';
import Reveal from './Reveal';

const About = () => {
  const { data } = usePortfolio();
  const { about } = data;

  return (
    <section
      id="about"
      className="py-24 bg-[#11071f] px-6 relative overflow-hidden"
    >
      {/* Signature center radial violet glow behind the 2x2 cards */}
      <div className="cosmic-radial-glow animate-float-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[520px] rounded-full pointer-events-none opacity-65" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Heading + Story */}
        <Reveal className="mb-14">
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-6">
            {about.heading}
          </h2>
          <div className="space-y-4 font-display text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        {/* Figma 2x2 Deep-Purple Gradient Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {about.cards.map((card, idx) => (
            <Reveal key={idx} delay={idx * 90} direction="up" className="h-full">
              <div className="cosmic-exp-card group relative h-full rounded-[15px] p-7 flex items-start gap-6 hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(113,39,186,0.35)] transition-all duration-300 overflow-hidden">
                {/* Soft icon badge with orbital ellipse underneath */}
                <div className="relative shrink-0 w-20 h-20 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-[#693b93]/25 blur-lg group-hover:bg-[#a362ff]/35 transition-colors" />
                  <div className="relative w-16 h-16 rounded-2xl bg-[#2c1250]/80 border border-[#693b93]/60 flex items-center justify-center text-3xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 shadow-inner">
                    {card.icon}
                  </div>
                </div>

                {/* Card Copy */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-white mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-4">
                    {card.description}
                  </p>
                  <span className="inline-flex items-center px-4 py-1.5 rounded-[10px] bg-[#2c1250] border border-[#693b93] text-[10px] font-medium uppercase tracking-widest text-white/90 group-hover:bg-[#4f228d] group-hover:border-[#a362ff]/60 transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
