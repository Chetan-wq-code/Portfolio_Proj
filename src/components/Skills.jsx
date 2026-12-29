import React from 'react';
import { usePortfolio } from '../context/usePortfolio';
import Reveal from './Reveal';

const getSkillBadge = (name = '') => {
  const lower = name.toLowerCase();
  if (lower.includes('react')) return { code: 'Re', color: '#61dafb' };
  if (lower.includes('tailwind')) return { code: 'Tw', color: '#38bdf8' };
  if (lower.includes('javascript') || lower === 'js')
    return { code: 'JS', color: '#f7df1e' };
  if (lower.includes('typescript') || lower === 'ts')
    return { code: 'TS', color: '#3178c6' };
  if (lower.includes('node')) return { code: 'No', color: '#68a063' };
  if (lower.includes('mongo')) return { code: 'DB', color: '#47a248' };
  if (lower.includes('express')) return { code: 'Ex', color: '#e2e8f0' };
  if (lower.includes('python')) return { code: 'Py', color: '#ffd43b' };
  if (lower.includes('ui/ux') || lower.includes('figma'))
    return { code: 'Ux', color: '#a362ff' };
  if (lower.includes('aws') || lower.includes('cloud'))
    return { code: 'AW', color: '#ff9900' };
  if (lower.includes('next')) return { code: 'Nx', color: '#f8fafc' };
  if (lower.includes('html')) return { code: 'H5', color: '#e34f26' };
  if (lower.includes('css')) return { code: 'C3', color: '#2965f1' };
  return {
    code: name.trim().slice(0, 2).toUpperCase() || '?',
    color: '#a362ff',
  };
};

const Skills = () => {
  const { data } = usePortfolio();
  const skillCategories = data.skills;

  // Flatten skills for the signature Figma orbital diagram (node 16:226)
  const flatSkills = skillCategories.flatMap((cat) => cat.skills || []);
  const splitIndex = Math.ceil(flatSkills.length / 2);
  const topRow = flatSkills.slice(0, splitIndex);
  const bottomRow = flatSkills.slice(splitIndex);

  const brandInitial = (data.profile.brandName || 'C').slice(0, 1).toUpperCase();

  const renderSkillNode = (skill, idx) => {
    const badge = getSkillBadge(skill.name);
    return (
      <div
        key={`${skill.name}-${idx}`}
        className="group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#251c31] border border-[#693b93]/50 flex items-center justify-center shadow-[0_0_20px_rgba(113,39,186,0.2)] hover:border-[#a362ff] hover:scale-110 hover:shadow-[0_0_28px_rgba(163,98,255,0.55)] transition-all duration-300 cursor-default"
      >
        <span
          className="text-xs sm:text-sm font-black tracking-tight"
          style={{ color: badge.color }}
        >
          {badge.code}
        </span>

        {/* Tooltip */}
        <span className="pointer-events-none opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-200 absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#1a0b2e] border border-[#a362ff]/40 text-[11px] font-medium text-white shadow-xl z-20">
          {skill.name}
        </span>
      </div>
    );
  };

  return (
    <section
      id="skills"
      className="py-24 bg-[#11071f] px-6 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Figma node 16:229–16:230 heading */}
        <Reveal className="text-center mb-12">
          <p className="font-display text-xl sm:text-2xl text-white leading-relaxed">
            I&apos;m currently looking to join a{' '}
            <span className="text-[#a362ff]">cross-functional</span> team
          </p>
          <p className="font-display text-sm sm:text-base text-white/75 mt-1">
            that values improving people&apos;s lives through accessible design
          </p>
        </Reveal>

        {/* Signature Orbital Skills Diagram (Figma node 16:226) */}
        <Reveal delay={100} className="relative flex flex-col items-center mb-16">
          {/* Two staggered circular tech icon rows */}
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              {topRow.map(renderSkillNode)}
            </div>
            {bottomRow.length > 0 && (
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                {bottomRow.map(renderSkillNode)}
              </div>
            )}
          </div>

          {/* Radiating curved connectors from icon rows to glowing sphere */}
          <div className="relative w-full max-w-[760px] h-[300px] sm:h-[340px] -mt-2 flex items-end justify-center pointer-events-none select-none">
            <svg
              viewBox="0 0 800 360"
              className="w-full h-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="connectorGrad"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#693b93" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#a362ff" stopOpacity="0.25" />
                </linearGradient>
                <radialGradient id="orbitalGlow" cx="50%" cy="62%" r="45%">
                  <stop offset="0%" stopColor="#763cac" stopOpacity="0.7" />
                  <stop offset="55%" stopColor="#4f228d" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#11071f" stopOpacity="0" />
                </radialGradient>
                <linearGradient
                  id="orbitRingGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#763cac" stopOpacity="0.15" />
                  <stop offset="50%" stopColor="#a362ff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#763cac" stopOpacity="0.15" />
                </linearGradient>
              </defs>

              {/* Central violet nebula glow */}
              <ellipse cx="400" cy="245" rx="280" ry="135" fill="url(#orbitalGlow)" />

              {/* Curved radiating connector lines matching Figma vectors 25–30 */}
              <path
                d="M275 0 C310 95, 370 140, 392 225"
                stroke="url(#connectorGrad)"
                strokeWidth="1"
              />
              <path
                d="M325 0 C348 85, 382 145, 396 225"
                stroke="url(#connectorGrad)"
                strokeWidth="1"
              />
              <path
                d="M378 0 C386 80, 394 145, 398 225"
                stroke="url(#connectorGrad)"
                strokeWidth="1"
              />
              <path
                d="M422 0 C414 80, 406 145, 402 225"
                stroke="url(#connectorGrad)"
                strokeWidth="1"
              />
              <path
                d="M475 0 C452 85, 418 145, 404 225"
                stroke="url(#connectorGrad)"
                strokeWidth="1"
              />
              <path
                d="M525 0 C490 95, 430 140, 408 225"
                stroke="url(#connectorGrad)"
                strokeWidth="1"
              />

              {/* Concentric tilted orbital rings (Figma ellipses 21–25) */}
              <ellipse
                cx="400"
                cy="255"
                rx="380"
                ry="88"
                stroke="url(#orbitRingGrad)"
                strokeWidth="1"
              />
              <ellipse
                cx="400"
                cy="252"
                rx="320"
                ry="76"
                stroke="url(#orbitRingGrad)"
                strokeWidth="1"
                opacity="0.85"
              />
              <ellipse
                cx="400"
                cy="248"
                rx="255"
                ry="64"
                stroke="url(#orbitRingGrad)"
                strokeWidth="1"
                opacity="0.7"
              />
              <ellipse
                cx="400"
                cy="238"
                rx="145"
                ry="82"
                stroke="#693b93"
                strokeWidth="1"
                opacity="0.45"
              />

              {/* Orbiting accent dots */}
              <circle cx="110" cy="222" r="4" fill="#a362ff" opacity="0.75" />
              <circle cx="195" cy="306" r="3" fill="#ccd6f6" opacity="0.55" />
              <circle cx="660" cy="215" r="4" fill="#a362ff" opacity="0.7" />
              <circle cx="605" cy="304" r="3" fill="#ccd6f6" opacity="0.5" />
              <circle cx="710" cy="272" r="3.5" fill="#763cac" opacity="0.8" />
            </svg>

            {/* Central glowing purple sphere with personal monogram */}
            <div className="animate-orbit-pulse absolute bottom-[44px] sm:bottom-[50px] left-1/2 -translate-x-1/2 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-b from-[#693b93] via-[#4f228d] to-[#2c1250] border border-[#a362ff]/50 flex items-center justify-center">
              <span className="font-display text-4xl sm:text-5xl text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.75)]">
                {brandInitial}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Clean Skill Category Chips (no progress bars) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <Reveal key={idx} delay={idx * 90} className="h-full">
              <div className="cosmic-exp-card h-full p-6 rounded-[15px] hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-base font-semibold text-[#a362ff] mb-5 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#a362ff] shadow-[0_0_10px_#a362ff]" />
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-3.5 py-1.5 rounded-full bg-[#1a0b2e]/90 border border-[#693b93]/50 text-xs sm:text-sm font-medium text-white/90 hover:border-[#a362ff] hover:text-white transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
