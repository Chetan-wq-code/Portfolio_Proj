import React, { useEffect, useState } from 'react';
import {
  AddButton,
  AdminCard,
  DangerButton,
  DragHandle,
  Field,
  IconButton,
  TagListEditor,
  TextArea,
  TextInput,
} from './AdminInputs';
import ProjectThumbnail from '../ProjectThumbnail';

const moveItem = (arr, from, to) => {
  if (to < 0 || to >= arr.length || from === to) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  return copy;
};

const moveOpenMap = (openMap, length, from, to) => {
  if (from === to || from < 0 || to < 0 || from >= length || to >= length) {
    return openMap;
  }
  const states = Array.from({ length }, (_, idx) => openMap[idx] ?? false);
  const reordered = moveItem(states, from, to);
  const next = {};
  reordered.forEach((isOpen, idx) => {
    next[idx] = isOpen;
  });
  return next;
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
  const [openMap, setOpenMap] = useState(() => ({ 0: true }));
  const [dragIdx, setDragIdx] = useState(null);
  const [overIdx, setOverIdx] = useState(null);

  const isProjectOpen = (idx) => openMap[idx] ?? false;

  const setProjectOpen = (idx, nextOpen) => {
    setOpenMap((prev) => ({ ...prev, [idx]: nextOpen }));
  };

  const allExpanded = value.length > 0 && value.every((_, idx) => isProjectOpen(idx));

  const toggleAll = () => {
    const nextState = !allExpanded;
    const nextMap = {};
    value.forEach((_, idx) => {
      nextMap[idx] = nextState;
    });
    setOpenMap(nextMap);
  };

  const reorderProject = (from, to) => {
    if (from === null || from === to || to < 0 || to >= value.length) return;
    onChange(moveItem(value, from, to));
    setOpenMap((prev) => moveOpenMap(prev, value.length, from, to));
  };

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
    setOpenMap((prev) => {
      const shifted = { 0: true };
      Object.entries(prev).forEach(([key, open]) => {
        shifted[Number(key) + 1] = open;
      });
      return shifted;
    });
  };

  const removeProject = (idx) => {
    onChange(value.filter((_, i) => i !== idx));
    setOpenMap((prev) => {
      const next = {};
      let cursor = 0;
      for (let i = 0; i < value.length; i += 1) {
        if (i === idx) continue;
        next[cursor] = prev[i] ?? false;
        cursor += 1;
      }
      return next;
    });
  };

  const resetDrag = () => {
    setDragIdx(null);
    setOverIdx(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          Drag the <span className="text-slate-200 font-semibold">⋮⋮</span> handle to reorder projects. Thumbnails auto-fetch from Live Demo or GitHub links.
        </p>
        <div className="flex items-center gap-2.5">
          {value.length > 1 && (
            <button
              type="button"
              onClick={toggleAll}
              className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800/70 hover:bg-slate-800 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          )}
          <AddButton onClick={addProject} className="px-5 py-2.5">
            + Add Project
          </AddButton>
        </div>
      </div>

      {value.map((project, idx) => {
        const isDragging = dragIdx === idx;
        const isDropTarget = dragIdx !== null && overIdx === idx && dragIdx !== idx;

        return (
          <div
            key={idx}
            onDragOver={(e) => {
              if (dragIdx === null) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              if (overIdx !== idx) setOverIdx(idx);
            }}
            onDragLeave={() => {
              if (overIdx === idx) setOverIdx(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              reorderProject(dragIdx, idx);
              resetDrag();
            }}
            className={`rounded-3xl transition-all ${
              isDragging ? 'opacity-45 scale-[0.99]' : ''
            } ${
              isDropTarget
                ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-[#0b1120]'
                : ''
            }`}
          >
            <AdminCard
              title={project.title || `Project ${idx + 1}`}
              description={
                project.tech?.length
                  ? project.tech.join(' · ')
                  : 'Shown in Projects section'
              }
              collapsible
              isOpen={isProjectOpen(idx)}
              onToggle={(nextOpen) => setProjectOpen(idx, nextOpen)}
              className={isDropTarget ? 'border-blue-400/70' : ''}
              leading={
                <DragHandle
                  title="Drag to reorder project"
                  onDragStart={(e) => {
                    setDragIdx(idx);
                    setOverIdx(idx);
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/plain', String(idx));
                  }}
                  onDragEnd={resetDrag}
                />
              }
              action={
                <div className="flex items-center gap-2">
                  <IconButton
                    disabled={idx === 0}
                    onClick={() => reorderProject(idx, idx - 1)}
                    title="Move project up"
                  >
                    ↑
                  </IconButton>
                  <IconButton
                    disabled={idx === value.length - 1}
                    onClick={() => reorderProject(idx, idx + 1)}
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
                    onChange={(e) =>
                      updateProject(idx, 'title', e.target.value)
                    }
                    placeholder="CineMax"
                  />
                </Field>
                <Field label="GitHub Repository URL">
                  <TextInput
                    type="url"
                    value={project.github}
                    onChange={(e) =>
                      updateProject(idx, 'github', e.target.value)
                    }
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
          </div>
        );
      })}
    </div>
  );
};

export default ProjectsEditor;
