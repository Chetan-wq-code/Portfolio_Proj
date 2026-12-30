import React, { useState } from 'react';

export const ChevronIcon = ({ isOpen = false, className = '' }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
      isOpen ? 'rotate-180' : 'rotate-0'
    } ${className}`}
  >
    <path
      d="M5 7.5L10 12.5L15 7.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DragHandle = ({
  title = 'Drag to reorder',
  className = '',
  ...props
}) => (
  <span
    role="button"
    tabIndex={0}
    title={title}
    aria-label={title}
    draggable
    {...props}
    className={`w-7 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-slate-700/60 cursor-grab active:cursor-grabbing select-none shrink-0 transition-colors ${className}`}
  >
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className="w-4 h-4 pointer-events-none"
    >
      <circle cx="5.5" cy="3.5" r="1.3" />
      <circle cx="10.5" cy="3.5" r="1.3" />
      <circle cx="5.5" cy="8" r="1.3" />
      <circle cx="10.5" cy="8" r="1.3" />
      <circle cx="5.5" cy="12.5" r="1.3" />
      <circle cx="10.5" cy="12.5" r="1.3" />
    </svg>
  </span>
);

export const AdminCard = ({
  title,
  description,
  leading,
  action,
  children,
  collapsible = false,
  defaultOpen = true,
  isOpen: controlledOpen,
  onToggle,
  className = '',
}) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = typeof controlledOpen === 'boolean';
  const open = collapsible ? (isControlled ? controlledOpen : internalOpen) : true;

  const handleToggle = () => {
    if (!collapsible) return;
    if (onToggle) {
      onToggle(!open);
    } else {
      setInternalOpen((prev) => !prev);
    }
  };

  return (
    <div
      className={`bg-slate-800/40 border border-white/10 rounded-3xl p-6 md:p-8 transition-all ${className}`}
    >
      {(title || description || action || leading) && (
        <div
          className={`flex flex-wrap items-center justify-between gap-4 ${
            open ? 'border-b border-white/5 pb-4 mb-6' : ''
          }`}
        >
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            {leading && <div className="shrink-0">{leading}</div>}
            {collapsible ? (
              <button
                type="button"
                onClick={handleToggle}
                aria-expanded={open}
                className="flex items-center gap-3 text-left flex-1 min-w-0 group cursor-pointer"
              >
                <span className="w-8 h-8 rounded-xl bg-slate-900/80 border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-white group-hover:border-blue-500/40 transition-colors shrink-0">
                  <ChevronIcon isOpen={open} />
                </span>
                <div className="min-w-0">
                  {title && (
                    <h3 className="text-lg font-bold text-white truncate">
                      {title}
                    </h3>
                  )}
                  {description && (
                    <p className="text-sm text-slate-400 mt-0.5 truncate">
                      {description}
                    </p>
                  )}
                </div>
              </button>
            ) : (
              <div className="min-w-0">
                {title && (
                  <h3 className="text-lg font-bold text-white">{title}</h3>
                )}
                {description && (
                  <p className="text-sm text-slate-400 mt-1">{description}</p>
                )}
              </div>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {open && <div className="space-y-6">{children}</div>}
    </div>
  );
};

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
