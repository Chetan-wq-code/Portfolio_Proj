import React from 'react';
import {
  AddButton,
  AdminCard,
  DangerButton,
  Field,
  TextArea,
  TextInput,
} from './AdminInputs';

const AboutEditor = ({ value, onChange }) => {
  const update = (key, val) => onChange({ ...value, [key]: val });

  const updateParagraph = (idx, text) => {
    const next = [...value.paragraphs];
    next[idx] = text;
    update('paragraphs', next);
  };

  const updateCard = (idx, key, val) => {
    const next = value.cards.map((card, i) =>
      i === idx ? { ...card, [key]: val } : card,
    );
    update('cards', next);
  };

  return (
    <div className="space-y-6">
      <AdminCard
        title="About Section Heading"
        description="Customize the section label and title."
        collapsible
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <Field label="Label">
            <TextInput
              value={value.sectionLabel}
              onChange={(e) => update('sectionLabel', e.target.value)}
              placeholder="01."
            />
          </Field>
          <div className="md:col-span-3">
            <Field label="Heading">
              <TextInput
                value={value.heading}
                onChange={(e) => update('heading', e.target.value)}
                placeholder="About Me"
              />
            </Field>
          </div>
        </div>
      </AdminCard>

      <AdminCard
        title="Story Paragraphs"
        description={`${value.paragraphs.length} paragraph${value.paragraphs.length === 1 ? '' : 's'} shown in the About section.`}
        collapsible
        action={
          <AddButton
            onClick={() => update('paragraphs', [...value.paragraphs, ''])}
          >
            + Add Paragraph
          </AddButton>
        }
      >
        <div className="space-y-4">
          {value.paragraphs.map((paragraph, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">
                  Paragraph {idx + 1}
                </span>
                <DangerButton
                  onClick={() =>
                    update(
                      'paragraphs',
                      value.paragraphs.filter((_, i) => i !== idx),
                    )
                  }
                >
                  Remove
                </DangerButton>
              </div>
              <TextArea
                rows={3}
                value={paragraph}
                onChange={(e) => updateParagraph(idx, e.target.value)}
                placeholder="Write about yourself..."
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard
        title="Highlight Cards"
        description={`${value.cards.length} card${value.cards.length === 1 ? '' : 's'} shown beside your About story.`}
        collapsible
        action={
          <AddButton
            onClick={() =>
              update('cards', [
                ...value.cards,
                { icon: '✨', title: 'New Card', description: '' },
              ])
            }
          >
            + Add Card
          </AddButton>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {value.cards.map((card, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  Card {idx + 1}
                </span>
                <DangerButton
                  onClick={() =>
                    update(
                      'cards',
                      value.cards.filter((_, i) => i !== idx),
                    )
                  }
                >
                  Delete
                </DangerButton>
              </div>
              <div className="grid grid-cols-4 gap-3">
                <Field label="Icon">
                  <TextInput
                    value={card.icon}
                    onChange={(e) => updateCard(idx, 'icon', e.target.value)}
                    placeholder="🎓"
                    className="text-center"
                  />
                </Field>
                <div className="col-span-3">
                  <Field label="Title">
                    <TextInput
                      value={card.title}
                      onChange={(e) => updateCard(idx, 'title', e.target.value)}
                      placeholder="Education"
                    />
                  </Field>
                </div>
              </div>
              <Field label="Description">
                <TextArea
                  rows={2}
                  value={card.description}
                  onChange={(e) =>
                    updateCard(idx, 'description', e.target.value)
                  }
                  placeholder="Card details..."
                />
              </Field>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
};

export default AboutEditor;
