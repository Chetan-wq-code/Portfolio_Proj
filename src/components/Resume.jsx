import React, { useEffect, useState } from 'react';
import { usePortfolio } from '../context/usePortfolio';
import { createPdfBlobUrl } from '../utils/pdfUtils';
import Reveal from './Reveal';

const Resume = () => {
  const { data } = usePortfolio();
  const { resume } = data;
  const [staticPdfState, setStaticPdfState] = useState({
    source: '',
    available: false,
  });
  const [uploadedPdfState, setUploadedPdfState] = useState({
    source: '',
    url: null,
  });

  // Create and revoke the Blob URL inside the same effect so React StrictMode
  // never leaves the link pointing at a revoked URL.
  useEffect(() => {
    const source = resume.pdfDataUrl;
    if (!source) return undefined;

    const blobUrl = createPdfBlobUrl(source);
    const frameId = requestAnimationFrame(() => {
      setUploadedPdfState({ source, url: blobUrl });
    });

    return () => {
      cancelAnimationFrame(frameId);
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [resume.pdfDataUrl]);

  useEffect(() => {
    if (resume.pdfDataUrl) return undefined;

    const targetUrl = resume.pdfUrl || '/resume.pdf';
    let active = true;

    const checkPdf = async () => {
      try {
        const res = await fetch(targetUrl, { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        const isPdf =
          res.ok && contentType.toLowerCase().includes('application/pdf');
        if (active) {
          setStaticPdfState({ source: targetUrl, available: isPdf });
        }
      } catch {
        if (active) {
          setStaticPdfState({ source: targetUrl, available: false });
        }
      }
    };

    checkPdf();
    return () => {
      active = false;
    };
  }, [resume.pdfDataUrl, resume.pdfUrl]);

  const targetStaticUrl = resume.pdfUrl || '/resume.pdf';
  const uploadedPdfUrl =
    resume.pdfDataUrl && uploadedPdfState.source === resume.pdfDataUrl
      ? uploadedPdfState.url
      : null;
  const hasStaticPdf =
    !resume.pdfDataUrl &&
    staticPdfState.source === targetStaticUrl &&
    staticPdfState.available;

  const activePdfUrl = uploadedPdfUrl || (hasStaticPdf ? targetStaticUrl : '');
  const hasPdf = Boolean(activePdfUrl);

  return (
    <section
      id="resume"
      className="py-24 bg-[#11071f] px-6 relative overflow-hidden"
    >
      <div className="cosmic-radial-glow animate-pulse-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[360px] rounded-full pointer-events-none opacity-55" />

      <div className="max-w-3xl mx-auto relative z-10">
        <Reveal direction="scale">
          <div className="cosmic-exp-card relative p-10 md:p-14 rounded-[18px] text-center overflow-hidden">
            <div className="bg-dot-grid absolute inset-0 opacity-30 pointer-events-none" />
            <div className="relative z-10">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#2c1250] border border-[#a362ff]/40 flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(163,98,255,0.3)]">
                📄
              </div>
              <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">
                My Resume
              </h2>
              <p className="font-display text-sm sm:text-base text-white/75 max-w-md mx-auto mb-9 leading-relaxed">
                Take a look at my latest resume in a new tab.
              </p>

              {hasPdf ? (
                <a
                  href={activePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex items-center gap-2.5 px-9 py-4 rounded-[12px] bg-[#4f228d] hover:bg-[#693b93] border border-[#a362ff]/55 text-white text-sm font-semibold tracking-wide transition-all duration-300 shadow-[0_0_30px_rgba(113,39,186,0.5)] hover:-translate-y-1"
                >
                  <span>View Resume</span>
                  <span className="text-base leading-none">↗</span>
                </a>
              ) : (
                <p className="text-sm text-white/65">
                  No resume PDF uploaded yet. Upload one in the Admin Dashboard under{' '}
                  <span className="text-[#a362ff] font-semibold">Resume PDF</span>, or place a file at{' '}
                  <code className="text-[#ccd6f6]">public/resume.pdf</code>.
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Resume;
