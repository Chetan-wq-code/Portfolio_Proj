import React from 'react';
import { usePortfolio } from '../../context/usePortfolio';

const Footer = ({ onOpenAdmin }) => {
  const { data } = usePortfolio();

  return (
    <footer className="py-12 bg-[#1a0b2e] px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-px bg-gradient-to-r from-transparent via-[#a362ff]/40 to-transparent" />

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <div className="font-display text-lg text-white mb-1">
            {data.profile.displayName || data.profile.name}
          </div>
          <p className="text-white/50 text-xs">{data.footer.tagline}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {data.contact.socials.map((social, idx) => (
            <a
              key={idx}
              href={social.url || '#'}
              target={social.url && social.url !== '#' ? '_blank' : undefined}
              rel={
                social.url && social.url !== '#'
                  ? 'noopener noreferrer'
                  : undefined
              }
              className="group relative text-white/65 hover:text-[#a362ff] transition-colors font-medium text-xs uppercase tracking-widest py-1"
            >
              {social.label}
              <span className="absolute left-0 bottom-0 h-px w-0 bg-[#a362ff] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4 text-white/40 text-xs">
          <span>© {new Date().getFullYear()} All Rights Reserved.</span>
          <a
            href="#/admin"
            onClick={(e) => {
              if (onOpenAdmin) {
                e.preventDefault();
                onOpenAdmin();
              }
            }}
            className="text-white/60 hover:text-[#a362ff] transition-all font-semibold border border-[#4f228d]/70 hover:border-[#a362ff] hover:bg-[#4f228d]/25 px-2.5 py-1 rounded-lg"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
