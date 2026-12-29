import React, { useCallback, useState } from 'react';
import defaultPortfolioData from '../data/defaultPortfolioData';
import { PortfolioContext } from './usePortfolio';

const STORAGE_KEY = 'portfolio_cms_data_v1';

const cloneDefaults = () => JSON.parse(JSON.stringify(defaultPortfolioData));

const mergeWithDefaults = (raw) => {
  const defaults = cloneDefaults();
  if (!raw || typeof raw !== 'object') {
    return defaults;
  }

  return {
    profile: { ...defaults.profile, ...(raw.profile || {}) },
    about: {
      ...defaults.about,
      ...(raw.about || {}),
      paragraphs: Array.isArray(raw.about?.paragraphs)
        ? raw.about.paragraphs
        : defaults.about.paragraphs,
      cards: Array.isArray(raw.about?.cards)
        ? raw.about.cards
        : defaults.about.cards,
    },
    skills: Array.isArray(raw.skills) ? raw.skills : defaults.skills,
    projects: Array.isArray(raw.projects) ? raw.projects : defaults.projects,
    resume: {
      ...defaults.resume,
      ...(raw.resume || {}),
      experience: Array.isArray(raw.resume?.experience)
        ? raw.resume.experience
        : defaults.resume.experience,
      education: Array.isArray(raw.resume?.education)
        ? raw.resume.education
        : defaults.resume.education,
      interests: Array.isArray(raw.resume?.interests)
        ? raw.resume.interests
        : defaults.resume.interests,
      languages: Array.isArray(raw.resume?.languages)
        ? raw.resume.languages
        : defaults.resume.languages,
    },
    contact: {
      ...defaults.contact,
      ...(raw.contact || {}),
      socials: Array.isArray(raw.contact?.socials)
        ? raw.contact.socials
        : defaults.contact.socials,
    },
    footer: { ...defaults.footer, ...(raw.footer || {}) },
  };
};

const readStoredState = () => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return { data: cloneDefaults(), hasCustomChanges: false };
    }
    const parsed = JSON.parse(saved);
    return { data: mergeWithDefaults(parsed), hasCustomChanges: true };
  } catch {
    return { data: cloneDefaults(), hasCustomChanges: false };
  }
};

export const PortfolioProvider = ({ children }) => {
  const [initial] = useState(readStoredState);
  const [data, setData] = useState(initial.data);
  const [hasCustomChanges, setHasCustomChanges] = useState(
    initial.hasCustomChanges,
  );

  const saveData = useCallback((nextData) => {
    const normalized = mergeWithDefaults(nextData);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      setData(normalized);
      setHasCustomChanges(true);
      return { ok: true };
    } catch (error) {
      const isQuota =
        error?.name === 'QuotaExceededError' || error?.code === 22;
      return {
        ok: false,
        error: isQuota
          ? 'Browser storage limit reached. Try uploading a smaller PDF/image (under ~2 MB) or removing embedded files.'
          : 'Unable to save changes to browser storage.',
      };
    }
  }, []);

  const resetToDefault = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
    const defaults = cloneDefaults();
    setData(defaults);
    setHasCustomChanges(false);
    return defaults;
  }, []);

  const exportJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-data.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, [data]);

  const importJson = useCallback(
    async (file) => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return { ok: false, error: 'Invalid JSON file format.' };
        }
        const merged = mergeWithDefaults(parsed);
        const result = saveData(merged);
        if (!result.ok) {
          return result;
        }
        return { ok: true, data: merged };
      } catch {
        return { ok: false, error: 'Could not parse JSON file.' };
      }
    },
    [saveData],
  );

  return (
    <PortfolioContext.Provider
      value={{
        data,
        hasCustomChanges,
        saveData,
        resetToDefault,
        exportJson,
        importJson,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
