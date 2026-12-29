import React, { useState } from 'react';
import { usePortfolio } from '../context/usePortfolio';
import Reveal from './Reveal';

const Contact = () => {
  const { data } = usePortfolio();
  const { contact } = data;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState({
    loading: false,
    success: '',
    error: '',
    details: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, success: '', error: '', details: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          result.error || 'Unable to send message. Please try again.',
        );
      }

      setFormData({ name: '', email: '', message: '' });
      setStatus({
        loading: false,
        success: 'Message sent successfully. I will reply soon.',
        error: '',
        details: result?.result?.messageId
          ? `Message ID: ${result.result.messageId}`
          : JSON.stringify(result?.result || result),
      });
    } catch (error) {
      setStatus({
        loading: false,
        success: '',
        error: error.message || 'Something went wrong.',
        details: '',
      });
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#11071f] px-6 relative overflow-hidden"
    >
      <div className="cosmic-radial-glow animate-float-reverse absolute bottom-0 left-[-100px] w-[420px] h-[420px] rounded-full pointer-events-none opacity-45" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Figma-style Contact Details */}
          <Reveal direction="left" className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl text-white">
              {contact.heading}
            </h2>
            <p className="font-display text-sm sm:text-[15px] text-white/80 leading-relaxed">
              {contact.subtitle}
            </p>

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${contact.email}`}
                className="block font-display text-base text-[#a362ff] hover:text-white transition-colors break-all"
              >
                {contact.email}
              </a>
              <p className="text-sm text-white/65">{contact.location}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-3">
              {contact.socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url || '#'}
                  target={
                    social.url && social.url !== '#' ? '_blank' : undefined
                  }
                  rel={
                    social.url && social.url !== '#'
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  title={social.label}
                  className="w-10 h-10 rounded-xl bg-[#251c31] border border-[#693b93]/50 text-white text-xs font-bold flex items-center justify-center hover:bg-[#4f228d] hover:border-[#a362ff] hover:-translate-y-1 transition-all duration-300 shadow-[0_0_18px_rgba(113,39,186,0.2)]"
                >
                  {social.shortLabel || social.label.slice(0, 2).toUpperCase()}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal direction="right" delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="cosmic-exp-card grid grid-cols-1 sm:grid-cols-2 gap-5 p-7 sm:p-9 rounded-[15px]"
            >
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-[11px] uppercase tracking-widest font-semibold text-[#ccd6f6]/80 ml-1"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-[#11071f]/80 border border-[#4f228d]/70 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#a362ff]/60 focus:border-[#a362ff] transition-all"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="text-[11px] uppercase tracking-widest font-semibold text-[#ccd6f6]/80 ml-1"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-[#11071f]/80 border border-[#4f228d]/70 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#a362ff]/60 focus:border-[#a362ff] transition-all"
                />
              </div>
              <div className="sm:col-span-2 space-y-2">
                <label
                  htmlFor="message"
                  className="text-[11px] uppercase tracking-widest font-semibold text-[#ccd6f6]/80 ml-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-[#11071f]/80 border border-[#4f228d]/70 text-white placeholder-white/30 text-sm focus:outline-none focus:ring-2 focus:ring-[#a362ff]/60 focus:border-[#a362ff] transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={status.loading}
                className="btn-shine sm:col-span-2 bg-[#4f228d] hover:bg-[#693b93] border border-[#a362ff]/45 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm tracking-wide py-3.5 rounded-xl shadow-[0_0_24px_rgba(113,39,186,0.4)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                {status.loading ? 'Sending...' : 'Send Message'}
              </button>
              {status.success && (
                <p className="sm:col-span-2 text-emerald-400 text-center text-sm font-medium">
                  {status.success}
                </p>
              )}
              {status.error && (
                <p className="sm:col-span-2 text-rose-400 text-center text-sm font-medium">
                  {status.error}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
