import React from 'react';
import { usePortfolio } from '../context/usePortfolio';
import Reveal from './Reveal';
import ProjectThumbnail from './ProjectThumbnail';

const Projects = () => {
  const { data } = usePortfolio();
  const { projects } = data;

  return (
    <section
      id="projects"
      className="py-24 bg-[#11071f] px-6 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative z-10 space-y-24 md:space-y-32">
        {projects.map((project, index) => {
          const isReversed = index % 2 === 1;
          const primaryLink = project.live || project.github;

          return (
            <Reveal key={index} delay={60}>
              <article className="group relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
                {/* Ambient purple halo behind the thumbnail side */}
                <div
                  className={`cosmic-radial-glow pointer-events-none absolute top-1/2 -translate-y-1/2 w-[480px] h-[420px] rounded-full opacity-55 ${
                    isReversed ? 'left-[-60px]' : 'right-[-60px]'
                  }`}
                />

                {/* Text & Overlapping Glassmorphic Card */}
                <div
                  className={`relative z-20 lg:col-span-7 ${
                    isReversed
                      ? 'lg:order-2 lg:text-right lg:-ml-16'
                      : 'lg:order-1 lg:-mr-16'
                  }`}
                >
                  <p className="text-xs sm:text-sm font-semibold text-[#9857d3] tracking-wide mb-1">
                    Featured Project
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#ccd6f6] mb-5 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>

                  {/* Overlapping glass card */}
                  <div className="cosmic-project-glass rounded-[14px] p-6 sm:p-7 text-left">
                    <p className="text-sm sm:text-[15px] text-[#ccd6f6]/90 leading-relaxed">
                      {project.description}
                    </p>
                    {project.tech?.length > 0 && (
                      <div
                        className={`flex flex-wrap gap-2 mt-4 ${
                          isReversed ? 'lg:justify-end' : ''
                        }`}
                      >
                        {project.tech.map((tag, i) => (
                          <span
                            key={i}
                            className="text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full bg-[#1a0b2e]/80 text-[#a362ff] border border-[#a362ff]/25"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Interactive Links */}
                  <div
                    className={`flex items-center gap-6 mt-5 ${
                      isReversed ? 'lg:justify-end' : ''
                    }`}
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ccd6f6] hover:text-[#a362ff] transition-colors group/link"
                      >
                        <span>GitHub</span>
                        <span className="transition-transform group-hover/link:translate-x-1">
                          →
                        </span>
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ccd6f6] hover:text-[#a362ff] transition-colors group/link"
                      >
                        <span>Live Demo</span>
                        <span className="transition-transform group-hover/link:translate-x-1">
                          ↗
                        </span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Thumbnail Frame */}
                <div
                  className={`relative z-10 lg:col-span-5 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="rounded-[15px] bg-[#2b0b3a] p-3 sm:p-4 border border-[#4f228d]/50 shadow-[0_20px_60px_rgba(0,0,0,0.45)] group-hover:border-[#a362ff]/60 group-hover:-translate-y-1 transition-all duration-300">
                    <ProjectThumbnail
                      project={project}
                      index={index}
                      className="h-56 sm:h-64 rounded-[10px] border-b-0"
                    >
                      {primaryLink && (
                        <a
                          href={primaryLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title}`}
                          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#1a0b2e]/85 border border-[#a362ff]/40 text-white flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 hover:bg-[#4f228d] transition-all duration-300 backdrop-blur-sm"
                        >
                          ↗
                        </a>
                      )}
                    </ProjectThumbnail>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
