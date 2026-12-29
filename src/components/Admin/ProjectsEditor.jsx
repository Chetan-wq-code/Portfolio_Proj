import React, { useEffect, useState } from 'react';
import {
  AddButton,
  AdminCard,
  DangerButton,
  Field,
  IconButton,
  TagListEditor,
  TextArea,
  TextInput,
} from './AdminInputs';
import ProjectThumbnail from '../ProjectThumbnail';

const moveItem = (arr, from, to) => {
  if (to < 0 || to >= arr.length) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  return copy;
};

const DebouncedThumbnailPreview = ({ project, index }) => {
  const [debouncedProject, setDebouncedProject] = useState(project);
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedProject(project);
    }, 600);
    return () => clearTimeout(timer);
  }, [project]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Thumbnail Preview
        </span>
        <button
          type="button"
          onClick={() => setRetryToken((prev) => prev + 1)}
          className="text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
        >
          ↻ Refresh
        </button>
      </div>
      <div className="group rounded-2xl overflow-hidden border border-white/10 max-w-md">
        <ProjectThumbnail
          project={debouncedProject}
          index={index}
          className="h-44 border-b-0"
          showSourceBadge
          retryToken={retryToken}
        />
      </div>
      <p className="text-xs text-slate-500">
        Auto-fetched from the Live Demo URL (or GitHub repo card as fallback).
      </p>
    </div>
  );
};

const ProjectsEditor = ({ value, onChange }) => {
  const updateProject = (idx, key, val) => {
    onChange(
      value.map((project, i) =>
        i === idx ? { ...project, [key]: val } : project,
      ),
    );
  };

  const addProject = () => {
    onChange([
      {
        title: 'New Project',
        description: '',
        tech: ['React'],
        github: '',
        live: '',
        thumbnail: '',
      },
      ...value,
    ]);
  };

  const removeProject = (idx) => {
    onChange(value.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          Updates the Projects grid. Thumbnails auto-fetch when you paste a Live Demo or GitHub link.
        </p>
        <AddButton onClick={addProject} className="px-5 py-2.5">
          + Add Project
        </AddButton>
      </div>

      {value.map((project, idx) => (
        <AdminCard
          key={idx}
          title={project.title || `Project ${idx + 1}`}
          description="Shown in Projects section"
          action={
            <div className="flex items-center gap-2">
              <IconButton
                disabled={idx === 0}
                onClick={() => onChange(moveItem(value, idx, idx - 1))}
                title="Move project up"
              >
                ↑
              </IconButton>
              <IconButton
                disabled={idx === value.length - 1}
                onClick={() => onChange(moveItem(value, idx, idx + 1))}
                title="Move project down"
              >
                ↓
              </IconButton>
              <DangerButton onClick={() => removeProject(idx)}>
                Delete
              </DangerButton>
            </div>
          }
        >
          <DebouncedThumbnailPreview project={project} index={idx} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field label="Project Title">
              <TextInput
                value={project.title}
                onChange={(e) => updateProject(idx, 'title', e.target.value)}
                placeholder="CineMax"
              />
            </Field>
            <Field label="GitHub Repository URL">
              <TextInput
                type="url"
                value={project.github}
                onChange={(e) => updateProject(idx, 'github', e.target.value)}
                placeholder="https://github.com/..."
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field label="Live Demo URL">
              <TextInput
                type="url"
                value={project.live}
                onChange={(e) => updateProject(idx, 'live', e.target.value)}
                placeholder="https://..."
              />
            </Field>
            <Field
              label="Custom Thumbnail URL (Optional)"
              hint="Overrides auto-fetch"
            >
              <TextInput
                type="url"
                value={project.thumbnail || ''}
                onChange={(e) =>
                  updateProject(idx, 'thumbnail', e.target.value)
                }
                placeholder="Leave blank to auto-fetch"
              />
            </Field>
          </div>

          <Field label="Description">
            <TextArea
              rows={3}
              value={project.description}
              onChange={(e) =>
                updateProject(idx, 'description', e.target.value)
              }
              placeholder="What does this project do?"
            />
          </Field>

          <Field label="Tech Stack Tags">
            <TagListEditor
              tags={project.tech}
              onChange={(tags) => updateProject(idx, 'tech', tags)}
              placeholder="Add tech (e.g., React) and press Enter"
            />
          </Field>
        </AdminCard>
      ))}
    </div>
  );
};

export default ProjectsEditor;
