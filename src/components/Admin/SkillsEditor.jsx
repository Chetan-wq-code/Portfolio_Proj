import React, { useState } from 'react';
import {
  AddButton,
  AdminCard,
  DangerButton,
  DragHandle,
  Field,
  IconButton,
  TextInput,
} from './AdminInputs';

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

const SkillsEditor = ({ value, onChange }) => {
  const [openMap, setOpenMap] = useState(() => ({ 0: true }));
  const [dragCatIdx, setDragCatIdx] = useState(null);
  const [overCatIdx, setOverCatIdx] = useState(null);
  const [dragSkill, setDragSkill] = useState(null); // { catIdx, skillIdx }
  const [overSkill, setOverSkill] = useState(null); // { catIdx, skillIdx }

  const isCategoryOpen = (idx) => openMap[idx] ?? false;

  const setCategoryOpen = (idx, nextOpen) => {
    setOpenMap((prev) => ({ ...prev, [idx]: nextOpen }));
  };

  const allExpanded = value.length > 0 && value.every((_, idx) => isCategoryOpen(idx));

  const toggleAll = () => {
    const nextState = !allExpanded;
    const nextMap = {};
    value.forEach((_, idx) => {
      nextMap[idx] = nextState;
    });
    setOpenMap(nextMap);
  };

  const reorderCategory = (from, to) => {
    if (from === null || from === to || to < 0 || to >= value.length) return;
    onChange(moveItem(value, from, to));
    setOpenMap((prev) => moveOpenMap(prev, value.length, from, to));
  };

  const reorderSkill = (fromCatIdx, fromSkillIdx, toCatIdx, toSkillIdx) => {
    if (
      fromCatIdx === null ||
      fromSkillIdx === null ||
      (fromCatIdx === toCatIdx && fromSkillIdx === toSkillIdx)
    ) {
      return;
    }

    if (fromCatIdx === toCatIdx) {
      onChange(
        value.map((cat, idx) =>
          idx === fromCatIdx
            ? { ...cat, skills: moveItem(cat.skills, fromSkillIdx, toSkillIdx) }
            : cat,
        ),
      );
      return;
    }

    // Move skill across categories
    const movedSkill = value[fromCatIdx]?.skills?.[fromSkillIdx];
    if (!movedSkill) return;
    onChange(
      value.map((cat, idx) => {
        if (idx === fromCatIdx) {
          return {
            ...cat,
            skills: cat.skills.filter((_, sIdx) => sIdx !== fromSkillIdx),
          };
        }
        if (idx === toCatIdx) {
          const nextSkills = [...cat.skills];
          nextSkills.splice(toSkillIdx, 0, movedSkill);
          return { ...cat, skills: nextSkills };
        }
        return cat;
      }),
    );
  };

  const updateCategoryTitle = (catIdx, title) => {
    onChange(
      value.map((cat, idx) => (idx === catIdx ? { ...cat, title } : cat)),
    );
  };

  const addCategory = () => {
    const newIndex = value.length;
    onChange([
      ...value,
      {
        title: 'New Category',
        skills: [{ name: 'New Skill', level: 70 }],
      },
    ]);
    setOpenMap((prev) => ({ ...prev, [newIndex]: true }));
  };

  const removeCategory = (catIdx) => {
    onChange(value.filter((_, idx) => idx !== catIdx));
    setOpenMap((prev) => {
      const next = {};
      let cursor = 0;
      for (let i = 0; i < value.length; i += 1) {
        if (i === catIdx) continue;
        next[cursor] = prev[i] ?? false;
        cursor += 1;
      }
      return next;
    });
  };

  const addSkill = (catIdx) => {
    onChange(
      value.map((cat, idx) =>
        idx === catIdx
          ? {
              ...cat,
              skills: [...cat.skills, { name: 'New Skill', level: 75 }],
            }
          : cat,
      ),
    );
  };

  const updateSkill = (catIdx, skillIdx, key, val) => {
    onChange(
      value.map((cat, cIdx) => {
        if (cIdx !== catIdx) return cat;
        return {
          ...cat,
          skills: cat.skills.map((skill, sIdx) =>
            sIdx === skillIdx ? { ...skill, [key]: val } : skill,
          ),
        };
      }),
    );
  };

  const removeSkill = (catIdx, skillIdx) => {
    onChange(
      value.map((cat, cIdx) =>
        cIdx === catIdx
          ? {
              ...cat,
              skills: cat.skills.filter((_, sIdx) => sIdx !== skillIdx),
            }
          : cat,
      ),
    );
  };

  const resetCategoryDrag = () => {
    setDragCatIdx(null);
    setOverCatIdx(null);
  };

  const resetSkillDrag = () => {
    setDragSkill(null);
    setOverSkill(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          Drag the <span className="text-slate-200 font-semibold">⋮⋮</span> handle to reorder categories or move skills within/across categories.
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
          <AddButton onClick={addCategory} className="px-5 py-2.5">
            + Add Category
          </AddButton>
        </div>
      </div>

      {value.map((category, catIdx) => {
        const isCatDragging = dragCatIdx === catIdx;
        const isCatDropTarget =
          dragCatIdx !== null && overCatIdx === catIdx && dragCatIdx !== catIdx;

        return (
          <div
            key={catIdx}
            onDragOver={(e) => {
              if (dragCatIdx === null) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = 'move';
              if (overCatIdx !== catIdx) setOverCatIdx(catIdx);
            }}
            onDragLeave={() => {
              if (overCatIdx === catIdx) setOverCatIdx(null);
            }}
            onDrop={(e) => {
              if (dragCatIdx === null) return;
              e.preventDefault();
              reorderCategory(dragCatIdx, catIdx);
              resetCategoryDrag();
            }}
            className={`rounded-3xl transition-all ${
              isCatDragging ? 'opacity-45 scale-[0.99]' : ''
            } ${
              isCatDropTarget
                ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-[#0b1120]'
                : ''
            }`}
          >
            <AdminCard
              title={category.title || `Category ${catIdx + 1}`}
              description={`${category.skills.length} skill${category.skills.length === 1 ? '' : 's'}`}
              collapsible
              isOpen={isCategoryOpen(catIdx)}
              onToggle={(nextOpen) => setCategoryOpen(catIdx, nextOpen)}
              className={isCatDropTarget ? 'border-blue-400/70' : ''}
              leading={
                <DragHandle
                  title="Drag to reorder category"
                  onDragStart={(e) => {
                    e.stopPropagation();
                    resetSkillDrag();
                    setDragCatIdx(catIdx);
                    setOverCatIdx(catIdx);
                    e.dataTransfer.effectAllowed = 'move';
                    e.dataTransfer.setData('text/plain', `cat:${catIdx}`);
                  }}
                  onDragEnd={resetCategoryDrag}
                />
              }
              action={
                <div className="flex items-center gap-2">
                  <IconButton
                    disabled={catIdx === 0}
                    onClick={() => reorderCategory(catIdx, catIdx - 1)}
                    title="Move category up"
                  >
                    ↑
                  </IconButton>
                  <IconButton
                    disabled={catIdx === value.length - 1}
                    onClick={() => reorderCategory(catIdx, catIdx + 1)}
                    title="Move category down"
                  >
                    ↓
                  </IconButton>
                  <DangerButton onClick={() => removeCategory(catIdx)}>
                    Delete Category
                  </DangerButton>
                </div>
              }
            >
              <Field label="Category Name">
                <TextInput
                  value={category.title}
                  onChange={(e) => updateCategoryTitle(catIdx, e.target.value)}
                  placeholder="Frontend"
                />
              </Field>

              <div
                className="space-y-3"
                onDragOver={(e) => {
                  if (!dragSkill || category.skills.length > 0) return;
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onDrop={(e) => {
                  if (!dragSkill || category.skills.length > 0) return;
                  e.preventDefault();
                  e.stopPropagation();
                  reorderSkill(dragSkill.catIdx, dragSkill.skillIdx, catIdx, 0);
                  resetSkillDrag();
                }}
              >
                {category.skills.length === 0 && (
                  <div className="p-4 rounded-2xl border border-dashed border-slate-700 text-center text-xs text-slate-500">
                    Drop a skill here or add a new skill below.
                  </div>
                )}

                {category.skills.map((skill, skillIdx) => {
                  const isSkillDragging =
                    dragSkill?.catIdx === catIdx &&
                    dragSkill?.skillIdx === skillIdx;
                  const isSkillDropTarget =
                    dragSkill !== null &&
                    overSkill?.catIdx === catIdx &&
                    overSkill?.skillIdx === skillIdx &&
                    !isSkillDragging;

                  return (
                    <div
                      key={skillIdx}
                      onDragOver={(e) => {
                        if (!dragSkill) return;
                        e.preventDefault();
                        e.stopPropagation();
                        e.dataTransfer.dropEffect = 'move';
                        if (
                          overSkill?.catIdx !== catIdx ||
                          overSkill?.skillIdx !== skillIdx
                        ) {
                          setOverSkill({ catIdx, skillIdx });
                        }
                      }}
                      onDrop={(e) => {
                        if (!dragSkill) return;
                        e.preventDefault();
                        e.stopPropagation();
                        reorderSkill(
                          dragSkill.catIdx,
                          dragSkill.skillIdx,
                          catIdx,
                          skillIdx,
                        );
                        resetSkillDrag();
                      }}
                      className={`p-4 rounded-2xl bg-slate-900/60 border flex flex-col md:flex-row md:items-center gap-3 transition-all ${
                        isSkillDragging
                          ? 'opacity-45 border-blue-500/40'
                          : isSkillDropTarget
                            ? 'border-blue-400 ring-2 ring-blue-500/60 bg-blue-500/5'
                            : 'border-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2 flex-1">
                        <DragHandle
                          title="Drag to reorder skill"
                          onDragStart={(e) => {
                            e.stopPropagation();
                            resetCategoryDrag();
                            setDragSkill({ catIdx, skillIdx });
                            setOverSkill({ catIdx, skillIdx });
                            e.dataTransfer.effectAllowed = 'move';
                            e.dataTransfer.setData(
                              'text/plain',
                              `skill:${catIdx}:${skillIdx}`,
                            );
                          }}
                          onDragEnd={resetSkillDrag}
                        />
                        <div className="flex-1">
                          <TextInput
                            value={skill.name}
                            onChange={(e) =>
                              updateSkill(
                                catIdx,
                                skillIdx,
                                'name',
                                e.target.value,
                              )
                            }
                            placeholder="Skill name (e.g., React.js)"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 md:w-56 shrink-0">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={skill.level}
                          onChange={(e) =>
                            updateSkill(
                              catIdx,
                              skillIdx,
                              'level',
                              Number(e.target.value),
                            )
                          }
                          className="flex-1 accent-emerald-500 cursor-pointer"
                        />
                        <span className="w-11 text-right text-sm font-bold text-emerald-400">
                          {skill.level}%
                        </span>
                      </div>

                      <DangerButton
                        onClick={() => removeSkill(catIdx, skillIdx)}
                        className="self-end md:self-auto"
                      >
                        Remove
                      </DangerButton>
                    </div>
                  );
                })}
              </div>

              <AddButton onClick={() => addSkill(catIdx)}>
                + Add Skill to {category.title || 'Category'}
              </AddButton>
            </AdminCard>
          </div>
        );
      })}
    </div>
  );
};

export default SkillsEditor;
