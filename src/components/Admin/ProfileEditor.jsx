import React, { useState } from 'react';
import { AdminCard, Field, TextArea, TextInput } from './AdminInputs';

const MAX_IMAGE_BYTES = 1.5 * 1024 * 1024;

const ProfileEditor = ({ value, onChange }) => {
  const [uploadError, setUploadError] = useState('');

  const update = (key, val) => {
    onChange({ ...value, [key]: val });
  };

  const handleAvatarUpload = (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file.');
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setUploadError('Image must be under 1.5 MB to fit in browser storage.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setUploadError('');
      update('avatarUrl', String(reader.result || ''));
    };
    reader.onerror = () => {
      setUploadError('Could not read the selected image.');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-6">
      <AdminCard
        title="Brand & Identity"
        description="Controls the navbar logo, hero heading, and footer name."
        collapsible
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Navbar Brand Text">
            <TextInput
              value={value.brandName}
              onChange={(e) => update('brandName', e.target.value)}
              placeholder="CHETAN"
            />
          </Field>
          <Field label="Navbar Brand Accent">
            <TextInput
              value={value.brandAccent}
              onChange={(e) => update('brandAccent', e.target.value)}
              placeholder=".dev"
            />
          </Field>
          <Field label="Hero Display Name">
            <TextInput
              value={value.displayName}
              onChange={(e) => update('displayName', e.target.value)}
              placeholder="Chetan"
            />
          </Field>
          <Field label="Full Name (Resume Header)">
            <TextInput
              value={value.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Chetan Devalatkar"
            />
          </Field>
        </div>

        <Field label="Headline / Role">
          <TextInput
            value={value.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="Full-Stack Developer | MERN Specialist"
          />
        </Field>

        <Field label="Hero Bio">
          <TextArea
            rows={4}
            value={value.bio}
            onChange={(e) => update('bio', e.target.value)}
            placeholder="Short introduction shown in the hero section..."
          />
        </Field>
      </AdminCard>

      <AdminCard
        title="Profile Photo"
        description="Use a URL, a file in /public, or upload an image (under 1.5 MB)."
        collapsible
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <img
            src={value.avatarUrl || '/profile.jpeg'}
            alt="Profile preview"
            className="w-24 h-24 rounded-full object-cover border-4 border-blue-500/80 shrink-0 bg-slate-900"
          />
          <div className="flex-1 w-full space-y-3">
            <Field label="Avatar URL / Data Path">
              <TextInput
                value={value.avatarUrl}
                onChange={(e) => update('avatarUrl', e.target.value)}
                placeholder="/profile.jpeg or https://..."
              />
            </Field>
            <div className="flex flex-wrap items-center gap-3">
              <label className="px-4 py-2 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-300 text-xs font-bold hover:bg-blue-600/30 transition-colors cursor-pointer">
                Upload Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={() => update('avatarUrl', '/profile.jpeg')}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Use Default Photo
              </button>
            </div>
            {uploadError && (
              <p className="text-xs text-rose-400">{uploadError}</p>
            )}
          </div>
        </div>
      </AdminCard>
    </div>
  );
};

export default ProfileEditor;
