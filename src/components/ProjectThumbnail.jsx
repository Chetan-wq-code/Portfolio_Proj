import React, { useMemo, useState } from 'react';
import { getThumbnailCandidates } from '../utils/projectThumbnail';

const bannerGradients = [
  'from-[#38126d] via-[#1a0b2e] to-[#11071f]',
  'from-[#4f228d] via-[#251043] to-[#130428]',
  'from-[#2c1250] via-[#1a0b2e] to-[#11071f]',
  'from-[#3f1d73] via-[#1e0a36] to-[#11071f]',
  'from-[#522493] via-[#240e40] to-[#11071f]',
];

const ThumbnailInner = ({ candidates, title, gradient, showSourceBadge }) => {
  const [attemptIndex, setAttemptIndex] = useState(0);
  const [loadedUrl, setLoadedUrl] = useState('');

  const current = candidates[attemptIndex] || null;
  const isLoaded = Boolean(current && loadedUrl === current.url);

  const handleError = () => {
    setAttemptIndex((prev) => prev + 1);
  };

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center overflow-hidden`}
    >
      {/* Fallback textured title banner */}
      <div className="bg-dot-grid absolute inset-0 opacity-40" />
      <div className="relative text-3xl sm:text-4xl font-black text-white/25 group-hover:text-white/40 group-hover:scale-110 transition-all duration-500 px-4 text-center tracking-tight">
        {title}
      </div>

      {/* Shimmer overlay while fetching thumbnail */}
      {current && !isLoaded && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse pointer-events-none"
          aria-hidden="true"
        />
      )}

      {/* Auto-fetched project thumbnail */}
      {current && (
        <img
          key={current.url}
          src={current.url}
          alt={`${title || 'Project'} preview`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onLoad={() => setLoadedUrl(current.url)}
          onError={handleError}
          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-105 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Soft bottom gradient for clean blend into card body */}
      {isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-slate-900/20 pointer-events-none" />
      )}

      {showSourceBadge && (
        <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-950/75 text-slate-200 border border-white/10 backdrop-blur-sm">
          {current && isLoaded
            ? current.source
            : current
              ? 'Loading…'
              : 'Fallback Banner'}
        </span>
      )}
    </div>
  );
};

const ProjectThumbnail = ({
  project,
  index = 0,
  className = 'h-44',
  showSourceBadge = false,
  retryToken = 0,
  children,
}) => {
  const candidates = useMemo(
    () => getThumbnailCandidates(project),
    [project],
  );
  const gradient = bannerGradients[index % bannerGradients.length];
  const candidateKey = `${retryToken}-${candidates.map((c) => c.url).join('|')}`;

  return (
    <div
      className={`relative overflow-hidden border-b border-white/5 ${className}`}
    >
      <ThumbnailInner
        key={candidateKey}
        candidates={candidates}
        title={project?.title}
        gradient={gradient}
        showSourceBadge={showSourceBadge}
      />
      {children}
    </div>
  );
};

export default ProjectThumbnail;
