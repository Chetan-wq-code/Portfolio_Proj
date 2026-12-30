import React, { useCallback, useEffect, useState } from 'react';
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

const writeLocalCache = (normalized) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return { ok: true };
  } catch (error) {
    const isQuota = error?.name === 'QuotaExceededError' || error?.code === 22;
    return {
      ok: false,
      error: isQuota
        ? 'Browser storage limit reached. Try uploading a smaller PDF/image (under ~2 MB) or removing embedded files.'
        : 'Unable to save changes to browser storage.',
    };
  }
};

const clearLocalCache = () => {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
};

const parseJsonSafe = async (response) => {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) return null;
  try {
    return await response.json();
  } catch {
    return null;
  }
};

export const PortfolioProvider = ({ children }) => {
  const [initial] = useState(readStoredState);
  const [data, setData] = useState(initial.data);
  const [hasCustomChanges, setHasCustomChanges] = useState(
    initial.hasCustomChanges,
  );
  const [storageMode, setStorageMode] = useState('local'); // 'mongodb' | 'local'
  const [isLoadingRemote, setIsLoadingRemote] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [remoteError, setRemoteError] = useState('');

  // Load persisted portfolio data from MongoDB on mount
  useEffect(() => {
    let active = true;

    const loadFromMongo = async () => {
      try {
        const response = await fetch('/api/portfolio', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store',
        });

        const payload = await parseJsonSafe(response);
        if (!active) return;

        if (!payload) {
          setStorageMode('local');
          setIsLoadingRemote(false);
          return;
        }

        if (!response.ok) {
          setStorageMode(payload.configured ? 'mongodb' : 'local');
          setRemoteError(payload.error || 'Unable to load data from MongoDB.');
          setIsLoadingRemote(false);
          return;
        }

        if (payload.configured) {
          setStorageMode('mongodb');
          setRemoteError('');
          if (payload.data && typeof payload.data === 'object') {
            const normalized = mergeWithDefaults(payload.data);
            setData(normalized);
            setHasCustomChanges(true);
            setLastUpdated(payload.updatedAt || null);
            writeLocalCache(normalized);
          }
        } else {
          setStorageMode('local');
        }
      } catch {
        if (active) {
          setStorageMode('local');
        }
      } finally {
        if (active) {
          setIsLoadingRemote(false);
        }
      }
    };

    loadFromMongo();
    return () => {
      active = false;
    };
  }, []);

  const saveData = useCallback(async (nextData) => {
    const normalized = mergeWithDefaults(nextData);

    // Attempt MongoDB save first
    try {
      const response = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ data: normalized }),
      });

      const payload = await parseJsonSafe(response);

      if (response.ok && payload?.ok) {
        setData(normalized);
        setHasCustomChanges(true);
        setStorageMode('mongodb');
        setLastUpdated(payload.updatedAt || new Date().toISOString());
        setRemoteError('');
        // Best-effort browser cache (does not block MongoDB save if quota is exceeded)
        writeLocalCache(normalized);
        return { ok: true, target: 'mongodb', data: normalized };
      }

      if (response.status === 401 || response.status === 403) {
        return {
          ok: false,
          error:
            payload?.error ||
            'Your admin session has expired. Please sign in again.',
        };
      }

      // If MongoDB is configured but returned a server/validation error, surface it
      if (payload && response.status !== 503 && response.status !== 404) {
        return {
          ok: false,
          error: payload.error || 'Failed to save changes to MongoDB.',
        };
      }
    } catch {
      // Network/API unavailable — fall through to localStorage fallback
    }

    const localResult = writeLocalCache(normalized);
    if (!localResult.ok) {
      return localResult;
    }

    setData(normalized);
    setHasCustomChanges(true);
    setStorageMode('local');
    return { ok: true, target: 'local', data: normalized };
  }, []);

  const resetToDefault = useCallback(async () => {
    let target = 'local';

    if (storageMode === 'mongodb') {
      try {
        const response = await fetch('/api/portfolio', {
          method: 'DELETE',
          credentials: 'same-origin',
        });
        const payload = await parseJsonSafe(response);

        if (response.status === 401 || response.status === 403) {
          return {
            ok: false,
            error:
              payload?.error ||
              'Your admin session has expired. Please sign in again.',
          };
        }

        if (!response.ok && response.status !== 503 && response.status !== 404) {
          return {
            ok: false,
            error: payload?.error || 'Failed to reset MongoDB data.',
          };
        }

        if (response.ok) {
          target = 'mongodb';
        }
      } catch {
        // Proceed with local reset if API is unreachable
      }
    }

    clearLocalCache();
    const defaults = cloneDefaults();
    setData(defaults);
    setHasCustomChanges(false);
    setLastUpdated(null);
    return { ok: true, data: defaults, target };
  }, [storageMode]);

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
        const result = await saveData(merged);
        if (!result.ok) {
          return result;
        }
        return { ok: true, data: merged, target: result.target };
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
        storageMode,
        isLoadingRemote,
        lastUpdated,
        remoteError,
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
