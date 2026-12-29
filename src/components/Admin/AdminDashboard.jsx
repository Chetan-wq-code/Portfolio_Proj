import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePortfolio } from '../../context/usePortfolio';
import { AdminCard } from './AdminInputs';
import ProfileEditor from './ProfileEditor';
import AboutEditor from './AboutEditor';
import SkillsEditor from './SkillsEditor';
import ProjectsEditor from './ProjectsEditor';
import ResumeEditor from './ResumeEditor';
import ContactEditor from './ContactEditor';

const TABS = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'profile', label: 'Profile & Hero', icon: '👤' },
  { id: 'about', label: 'About', icon: '📝' },
  { id: 'skills', label: 'Skills', icon: '⚡' },
  { id: 'projects', label: 'Projects', icon: '🚀' },
  { id: 'resume', label: 'Resume PDF', icon: '📄' },
  { id: 'contact', label: 'Contact & Footer', icon: '✉️' },
];

const AdminDashboard = ({ onBack, onLogout, username = 'admin' }) => {
  const {
    data,
    hasCustomChanges,
    saveData,
    resetToDefault,
    exportJson,
    importJson,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState('overview');
  const [draft, setDraft] = useState(() =>
    JSON.parse(JSON.stringify(data)),
  );
  const [toast, setToast] = useState(null);
  const fileInputRef = useRef(null);

  const isDirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(data),
    [draft, data],
  );

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleSave = useCallback(() => {
    const result = saveData(draft);
    if (result.ok) {
      showToast('success', 'Changes saved to browser storage.');
    } else {
      showToast('error', result.error || 'Failed to save changes.');
    }
  }, [draft, saveData, showToast]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        handleSave();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSave]);

  const handleDiscard = () => {
    setDraft(JSON.parse(JSON.stringify(data)));
    showToast('info', 'Reverted unsaved changes.');
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      'Reset all portfolio content back to the built-in defaults? This clears saved browser edits.',
    );
    if (!confirmed) return;
    const defaults = resetToDefault();
    setDraft(JSON.parse(JSON.stringify(defaults)));
    showToast('success', 'Portfolio reset to default content.');
  };

  const handleImport = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const result = await importJson(file);
    if (result.ok) {
      setDraft(JSON.parse(JSON.stringify(result.data)));
      showToast('success', `Imported ${file.name} and applied changes.`);
    } else {
      showToast('error', result.error || 'Could not import JSON file.');
    }
  };

  const handleBack = () => {
    if (isDirty) {
      const leave = window.confirm(
        'You have unsaved changes. Leave the admin dashboard without saving?',
      );
      if (!leave) return;
    }
    onBack();
  };

  const handleSignOut = () => {
    if (isDirty) {
      const leave = window.confirm(
        'You have unsaved changes. Sign out without saving?',
      );
      if (!leave) return;
    }
    onLogout?.();
  };

  const totalSkills = draft.skills.reduce(
    (sum, cat) => sum + (cat.skills?.length || 0),
    0,
  );
  const currentTabMeta = TABS.find((tab) => tab.id === activeTab) || TABS[0];

  const stats = [
    {
      label: 'Projects',
      value: draft.projects.length,
      accent: 'text-blue-400',
      tab: 'projects',
    },
    {
      label: 'Skills',
      value: totalSkills,
      sub: `${draft.skills.length} categories`,
      accent: 'text-emerald-400',
      tab: 'skills',
    },
    {
      label: 'About Cards',
      value: draft.about.cards.length,
      sub: `${draft.about.paragraphs.length} paragraphs`,
      accent: 'text-purple-400',
      tab: 'about',
    },
    {
      label: 'Resume PDF',
      value: draft.resume.pdfDataUrl ? 'Uploaded' : 'Static',
      sub: draft.resume.pdfDataUrl
        ? draft.resume.pdfFileName || 'Stored locally'
        : draft.resume.pdfUrl || '/resume.pdf',
      accent: draft.resume.pdfDataUrl ? 'text-emerald-400' : 'text-amber-400',
      tab: 'resume',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100 flex flex-col lg:flex-row">
      {/* Hidden JSON Import Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleImport}
        className="hidden"
      />

      {/* Sidebar */}
      <aside className="lg:w-72 lg:min-h-screen bg-slate-900 border-b lg:border-b-0 lg:border-r border-white/10 p-5 flex flex-col gap-6 shrink-0">
        <div className="flex items-center justify-between lg:block">
          <div>
            <div className="text-xl font-black text-white tracking-tighter">
              {draft.profile.brandName}
              <span className="text-blue-500">
                {draft.profile.brandAccent}
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mt-1">
              Admin Dashboard
            </p>
            <p className="text-[11px] font-medium text-emerald-400 mt-1">
              Signed in as {username}
            </p>
          </div>
          <button
            type="button"
            onClick={handleBack}
            className="lg:hidden px-3 py-2 rounded-xl border border-slate-700 text-xs font-bold text-slate-200 hover:bg-slate-800 cursor-pointer"
          >
            ← Live Site
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Utility Actions */}
        <div className="hidden lg:flex flex-col gap-2 mt-auto pt-6 border-t border-white/10">
          <button
            type="button"
            onClick={exportJson}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-white/10 transition-colors cursor-pointer"
          >
            ↓ Export JSON Backup
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-white/10 transition-colors cursor-pointer"
          >
            ↑ Import JSON Backup
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="w-full px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-bold border border-rose-500/20 transition-colors cursor-pointer"
          >
            Reset to Defaults
          </button>
          <button
            type="button"
            onClick={handleBack}
            className="w-full mt-2 px-4 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-bold transition-colors cursor-pointer"
          >
            ← Back to Live Site
          </button>
          {onLogout && (
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-rose-500/15 hover:text-rose-300 hover:border-rose-500/30 text-slate-300 text-xs font-bold border border-white/10 transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          )}
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 bg-[#0b1120]/90 backdrop-blur-md border-b border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-2xl">{currentTabMeta.icon}</span>
            <div className="min-w-0">
              <h1 className="text-xl font-black text-white truncate">
                {currentTabMeta.label}
              </h1>
              <div className="flex items-center gap-2 mt-0.5">
                {isDirty ? (
                  <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    Unsaved changes
                  </span>
                ) : hasCustomChanges ? (
                  <span className="text-[11px] font-bold text-emerald-400">
                    Saved in this browser
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-slate-500">
                    Using built-in defaults
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isDirty && (
              <button
                type="button"
                onClick={handleDiscard}
                className="px-4 py-2 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 text-sm font-bold transition-colors cursor-pointer"
              >
                Discard
              </button>
            )}
            <button
              type="button"
              onClick={handleSave}
              disabled={!isDirty}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-bold shadow-lg shadow-emerald-900/20 transition-all cursor-pointer"
            >
              Save Changes
            </button>
            {onLogout && (
              <button
                type="button"
                onClick={handleSignOut}
                className="lg:hidden px-3.5 py-2 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs font-bold hover:bg-rose-500/20 transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            )}
          </div>
        </header>

        {/* Toast Banner */}
        {toast && (
          <div className="px-6 pt-4">
            <div
              className={`px-4 py-3 rounded-2xl text-sm font-semibold border flex items-center justify-between gap-4 ${
                toast.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : toast.type === 'error'
                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    : 'bg-blue-500/10 border-blue-500/30 text-blue-300'
              }`}
            >
              <span>{toast.message}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Active Tab Content */}
        <main className="flex-1 p-6 md:p-8 max-w-5xl w-full mx-auto space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => setActiveTab(stat.tab)}
                    className="text-left p-6 rounded-3xl bg-slate-800/40 border border-white/10 hover:border-blue-500/40 transition-all cursor-pointer"
                  >
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      {stat.label}
                    </p>
                    <p className={`text-3xl font-black mt-2 ${stat.accent}`}>
                      {stat.value}
                    </p>
                    {stat.sub && (
                      <p className="text-xs text-slate-500 mt-1 truncate">
                        {stat.sub}
                      </p>
                    )}
                  </button>
                ))}
              </div>

              {/* Quick Actions */}
              <AdminCard
                title="Quick Edit"
                description="Jump straight to any section of your portfolio website."
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {TABS.filter((tab) => tab.id !== 'overview').map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className="flex items-center gap-3 p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-blue-500/40 hover:bg-slate-900 text-left transition-all cursor-pointer"
                    >
                      <span className="text-xl">{tab.icon}</span>
                      <span className="text-sm font-bold text-white">
                        {tab.label}
                      </span>
                    </button>
                  ))}
                </div>
              </AdminCard>

              {/* Storage & Deployment Note */}
              <AdminCard
                title="How Saving Works"
                description="Client-side persistence via browser localStorage with JSON backup."
              >
                <p className="text-sm text-slate-300 leading-relaxed">
                  Edits you save here are stored in this browser&apos;s{' '}
                  <code className="text-blue-300">localStorage</code> and apply immediately to your live preview — no server or database required. To back up your edits or move them to another device or deployed site, use{' '}
                  <span className="text-white font-semibold">Export JSON Backup</span> and{' '}
                  <span className="text-white font-semibold">Import JSON Backup</span>. Press{' '}
                  <kbd className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-xs text-slate-200">
                    Ctrl+S
                  </kbd>{' '}
                  anytime to save.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={exportJson}
                    className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    ↓ Export JSON Backup
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    ↑ Import JSON Backup
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Reset to Defaults
                  </button>
                </div>
              </AdminCard>
            </div>
          )}

          {activeTab === 'profile' && (
            <ProfileEditor
              value={draft.profile}
              onChange={(profile) => setDraft((prev) => ({ ...prev, profile }))}
            />
          )}

          {activeTab === 'about' && (
            <AboutEditor
              value={draft.about}
              onChange={(about) => setDraft((prev) => ({ ...prev, about }))}
            />
          )}

          {activeTab === 'skills' && (
            <SkillsEditor
              value={draft.skills}
              onChange={(skills) => setDraft((prev) => ({ ...prev, skills }))}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsEditor
              value={draft.projects}
              onChange={(projects) =>
                setDraft((prev) => ({ ...prev, projects }))
              }
            />
          )}

          {activeTab === 'resume' && (
            <ResumeEditor
              value={draft.resume}
              onChange={(resume) => setDraft((prev) => ({ ...prev, resume }))}
            />
          )}

          {activeTab === 'contact' && (
            <ContactEditor
              contact={draft.contact}
              footer={draft.footer}
              onChangeContact={(contact) =>
                setDraft((prev) => ({ ...prev, contact }))
              }
              onChangeFooter={(footer) =>
                setDraft((prev) => ({ ...prev, footer }))
              }
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
