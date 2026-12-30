import React, { useEffect, useState } from 'react';
import {
  AdminCard,
  ChevronIcon,
  DangerButton,
  Field,
  TextInput,
} from './AdminInputs';
import { createPdfBlobUrl } from '../../utils/pdfUtils';

const MAX_PDF_BYTES = 2.5 * 1024 * 1024;

const formatBytes = (bytes) => {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const estimateDataUrlBytes = (dataUrl) => {
  if (!dataUrl) return 0;
  const base64 = dataUrl.split(',')[1] || '';
  return Math.floor((base64.length * 3) / 4);
};

const ResumeEditor = ({ value, onChange }) => {
  const [pdfError, setPdfError] = useState('');
  const [previewState, setPreviewState] = useState({ source: '', url: null });
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    const source = value.pdfDataUrl;
    if (!source) return undefined;

    const blobUrl = createPdfBlobUrl(source);
    const frameId = requestAnimationFrame(() => {
      setPreviewState({ source, url: blobUrl });
    });

    return () => {
      cancelAnimationFrame(frameId);
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
      }
    };
  }, [value.pdfDataUrl]);

  const previewUrl =
    value.pdfDataUrl && previewState.source === value.pdfDataUrl
      ? previewState.url
      : null;

  const update = (key, val) => onChange({ ...value, [key]: val });

  const handlePdfUpload = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (
      file.type !== 'application/pdf' &&
      !file.name.toLowerCase().endsWith('.pdf')
    ) {
      setPdfError('Please upload a PDF file (.pdf).');
      return;
    }

    if (file.size > MAX_PDF_BYTES) {
      setPdfError(
        `PDF is ${formatBytes(file.size)}. Keep it under 2.5 MB for browser storage, or save larger files directly at public/resume.pdf.`,
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPdfError('');
      setShowPreview(true);
      onChange({
        ...value,
        pdfDataUrl: String(reader.result || ''),
        pdfFileName: file.name,
      });
    };
    reader.onerror = () => {
      setPdfError('Failed to read the selected PDF file.');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <AdminCard
        title="Resume PDF"
        description="Upload a PDF (max 2.5 MB) to display and allow downloads in your Resume section."
        collapsible
      >
        <div className="p-6 rounded-2xl border-2 border-dashed border-slate-700 bg-slate-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            {value.pdfDataUrl ? (
              <>
                <p className="text-sm font-bold text-emerald-400">
                  ✓ {value.pdfFileName || 'Uploaded Resume.pdf'}
                </p>
                <p className="text-xs text-slate-400">
                  Stored locally ({formatBytes(estimateDataUrlBytes(value.pdfDataUrl))}). Remember to click Save Changes.
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-bold text-slate-200">
                  No uploaded PDF in browser storage
                </p>
                <p className="text-xs text-slate-400">
                  Upload a PDF here, or place a static file at{' '}
                  <code className="text-slate-300">public/resume.pdf</code>.
                </p>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer">
              {value.pdfDataUrl ? 'Replace PDF' : 'Upload PDF'}
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={handlePdfUpload}
                className="hidden"
              />
            </label>
            {value.pdfDataUrl && (
              <>
                {previewUrl && (
                  <button
                    type="button"
                    onClick={() => setShowPreview((prev) => !prev)}
                    aria-expanded={showPreview}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>{showPreview ? 'Hide Preview' : 'Preview PDF'}</span>
                    <ChevronIcon isOpen={showPreview} className="w-3.5 h-3.5" />
                  </button>
                )}
                <DangerButton
                  className="px-4 py-2.5 rounded-xl"
                  onClick={() =>
                    onChange({ ...value, pdfDataUrl: '', pdfFileName: '' })
                  }
                >
                  Remove PDF
                </DangerButton>
              </>
            )}
          </div>
        </div>

        {pdfError && <p className="text-xs text-rose-400">{pdfError}</p>}

        {showPreview && previewUrl && (
          <div className="rounded-2xl overflow-hidden border border-slate-700 bg-white">
            <object
              data={previewUrl}
              type="application/pdf"
              aria-label="Uploaded resume PDF preview"
              className="w-full h-[65vh] min-h-[420px] bg-white"
            >
              <div className="p-6 text-center bg-slate-900 text-slate-300 space-y-3">
                <p className="text-sm">
                  Inline preview is unavailable in this browser.
                </p>
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold"
                >
                  Open PDF ↗
                </a>
              </div>
            </object>
          </div>
        )}

        <Field
          label="Static Fallback PDF Path"
          hint="Used if no PDF is uploaded above"
        >
          <TextInput
            value={value.pdfUrl}
            onChange={(e) => update('pdfUrl', e.target.value)}
            placeholder="/resume.pdf"
          />
        </Field>
      </AdminCard>
    </div>
  );
};

export default ResumeEditor;
