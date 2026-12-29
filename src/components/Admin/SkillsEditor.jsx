import React from 'react';
import {
  AddButton,
  AdminCard,
  DangerButton,
  Field,
  IconButton,
  TextInput,
} from './AdminInputs';

const moveItem = (arr, from, to) => {
  if (to < 0 || to >= arr.length) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  return copy;
};

const SkillsEditor = ({ value, onChange }) => {
  const updateCategoryTitle = (catIdx, title) => {
    onChange(
      value.map((cat, idx) => (idx === catIdx ? { ...cat, title } : cat)),
    );
  };

  const addCategory = () => {
    onChange([
      ...value,
      {
        title: 'New Category',
        skills: [{ name: 'New Skill', level: 70 }],
      },
    ]);
  };

  const removeCategory = (catIdx) => {
    onChange(value.filter((_, idx) => idx !== catIdx));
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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          Updates the Technical Arsenal skills section.
        </p>
        <AddButton onClick={addCategory} className="px-5 py-2.5">
          + Add Category
        </AddButton>
      </div>

      {value.map((category, catIdx) => (
        <AdminCard
          key={catIdx}
          title={category.title || `Category ${catIdx + 1}`}
          action={
            <div className="flex items-center gap-2">
              <IconButton
                disabled={catIdx === 0}
                onClick={() => onChange(moveItem(value, catIdx, catIdx - 1))}
                title="Move category up"
              >
                ↑
              </IconButton>
              <IconButton
                disabled={catIdx === value.length - 1}
                onClick={() => onChange(moveItem(value, catIdx, catIdx + 1))}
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

          <div className="space-y-3">
            {category.skills.map((skill, skillIdx) => (
              <div
                key={skillIdx}
                className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 flex flex-col md:flex-row md:items-center gap-4"
              >
                <div className="flex-1">
                  <TextInput
                    value={skill.name}
                    onChange={(e) =>
                      updateSkill(catIdx, skillIdx, 'name', e.target.value)
                    }
                    placeholder="Skill name (e.g., React.js)"
                  />
                </div>

                <div className="flex items-center gap-3 md:w-64 shrink-0">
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
                  <span className="w-12 text-right text-sm font-bold text-emerald-400">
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
            ))}
          </div>

          <AddButton onClick={() => addSkill(catIdx)}>
            + Add Skill to {category.title || 'Category'}
          </AddButton>
        </AdminCard>
      ))}
    </div>
  );
};

export default SkillsEditor;
