import React, { useEffect, useState } from 'react';
import { usePortfolio } from '../../context/usePortfolio';

const NAV_LINKS = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Resume', href: '#resume', id: 'resume' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = () => {
  const { data } = usePortfolio();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0,
      );
      if (scrollY < 200) {
        setActiveId('');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4 font-nav ${
        scrolled
          ? 'bg-[#1a0b2e]/95 backdrop-blur-xl shadow-[0px_6px_22px_-3px_rgba(0,0,0,0.45)] border-b border-[#a362ff]/15'
          : 'bg-[#1a0b2e] shadow-[0px_6px_22px_-3px_rgba(0,0,0,0.2)]'
      }`}
    >
      {/* Scroll progress bar */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#7127ba] via-[#a362ff] to-[#6ebff4] transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />

      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-lg font-extrabold text-white tracking-tight hover:opacity-90 transition-opacity"
        >
          <span className="w-8 h-8 rounded-lg bg-[#2c1250] border border-[#a362ff]/40 flex items-center justify-center text-[#a362ff] text-sm font-black shadow-[0_0_16px_rgba(163,98,255,0.3)]">
            {(data.profile.brandName || 'C').slice(0, 1).toUpperCase()}
          </span>
          <span>
            {data.profile.brandName}
            <span className="text-[#a362ff]">{data.profile.brandAccent}</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1 transition-colors ${
                  isActive
                    ? 'text-[#a362ff]'
                    : 'text-white/90 hover:text-[#a362ff]'
                }`}
              >
                {link.name}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] rounded-full bg-[#a362ff] transition-all duration-300 ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden text-white w-10 h-10 rounded-xl bg-[#2c1250]/60 border border-[#a362ff]/25 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          <span
            className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${
              isOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${
              isOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${
              isOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="btn-shine hidden md:inline-flex items-center bg-[#2c1250] hover:bg-[#4f228d] border border-[#693b93] text-white px-5 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(113,39,186,0.25)]"
        >
          Hire Me
        </a>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
        }`}
      >
        <div className="bg-[#130428] border border-[#4f228d]/60 rounded-2xl p-5 flex flex-col gap-2.5 shadow-2xl">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-medium text-sm py-2.5 px-3 rounded-xl transition-colors ${
                  isActive
                    ? 'bg-[#2c1250] text-[#a362ff] border border-[#a362ff]/30'
                    : 'text-white/90 hover:bg-[#2c1250]/40'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="btn-shine bg-[#4f228d] text-white text-center py-3 rounded-xl font-semibold text-sm mt-1 border border-[#a362ff]/40"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
