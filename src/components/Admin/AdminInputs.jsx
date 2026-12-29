import React, { useState } from 'react';

export const AdminCard = ({ title, description, action, children }) => (
  <div className="bg-slate-800/40 border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">
    {(title || description || action) && (
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          {title && <h3 className="text-lg font-bold text-white">{title}</h3>}
          {description && (
            <p className="text-sm text-slate-400 mt-1">{description}</p>
          )}
        </div>
        {action}
      </div>
    )}
    {children}
  </div>
);

export const Field = ({ label, hint, children }) => (
  <div className="space-y-2">
    <div className="flex items-baseline justify-between gap-2">
      <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
        {label}
      </label>
      {hint && <span className="text-xs text-slate-500">{hint}</span>}
    </div>
    {children}
  </div>
);

export const TextInput = ({ className = '', ...props }) => (
  <input
    {...props}
    className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${className}`}
  />
);

export const TextArea = ({ className = '', rows = 3, ...props }) => (
  <textarea
    rows={rows}
    {...props}
    className={`w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-y ${className}`}
  />
);

export const DangerButton = ({ children, className = '', ...props }) => (
  <button
    type="button"
    {...props}
    className={`px-3 py-1.5 rounded-lg text-xs font-bold text-rose-400 bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 transition-colors cursor-pointer ${className}`}
  >
    {children}
  </button>
);

export const AddButton = ({ children, className = '', ...props }) => (
  <button
    type="button"
    {...props}
    className={`px-4 py-2 rounded-xl text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors cursor-pointer ${className}`}
  >
    {children}
  </button>
);

export const IconButton = ({ children, className = '', ...props }) => (
  <button
    type="button"
    {...props}
    className={`w-8 h-8 rounded-lg text-xs font-bold text-slate-300 bg-slate-800 border border-white/10 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer ${className}`}
  >
    {children}
  </button>
);

export const TagListEditor = ({
  tags = [],
  onChange,
  placeholder = 'Add item and press Enter',
}) => {
  const [input, setInput] = useState('');

  const addTag = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    if (tags.includes(trimmed)) {
      setInput('');
      return;
    }
    onChange([...tags, trimmed]);
    setInput('');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {tags.length === 0 && (
          <span className="text-xs text-slate-500 italic">No items yet.</span>
        )}
        {tags.map((tag, idx) => (
          <span
            key={`${tag}-${idx}`}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20"
          >
            {tag}
            <button
              type="button"
              onClick={() => onChange(tags.filter((_, i) => i !== idx))}
              className="text-blue-300/70 hover:text-rose-400 cursor-pointer"
              aria-label={`Remove ${tag}`}
            >
              ✕
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <TextInput
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addTag();
            }
          }}
          placeholder={placeholder}
        />
        <AddButton onClick={addTag} className="shrink-0 px-4">
          + Add
        </AddButton>
      </div>
    </div>
  );
};
