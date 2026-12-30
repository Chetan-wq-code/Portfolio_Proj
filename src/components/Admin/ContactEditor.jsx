import React from 'react';
import {
  AddButton,
  AdminCard,
  DangerButton,
  Field,
  TextInput,
} from './AdminInputs';

const ContactEditor = ({ contact, footer, onChangeContact, onChangeFooter }) => {
  const update = (key, val) => onChangeContact({ ...contact, [key]: val });

  const updateSocial = (idx, key, val) => {
    update(
      'socials',
      contact.socials.map((s, i) => (i === idx ? { ...s, [key]: val } : s)),
    );
  };

  return (
    <div className="space-y-6">
      <AdminCard
        title="Contact Section"
        description="Updates the Contact section and email/location details."
        collapsible
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="Section Heading">
            <TextInput
              value={contact.heading}
              onChange={(e) => update('heading', e.target.value)}
              placeholder="Get In Touch"
            />
          </Field>
          <Field label="Location">
            <TextInput
              value={contact.location}
              onChange={(e) => update('location', e.target.value)}
              placeholder="Belgaum, Karnataka"
            />
          </Field>
        </div>
        <Field label="Subtitle">
          <TextInput
            value={contact.subtitle}
            onChange={(e) => update('subtitle', e.target.value)}
            placeholder="Have a project in mind?"
          />
        </Field>
        <Field label="Email Address">
          <TextInput
            type="email"
            value={contact.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="you@example.com"
          />
        </Field>
      </AdminCard>

      <AdminCard
        title="Social Links"
        description={`${contact.socials.length} link${contact.socials.length === 1 ? '' : 's'} shown in Contact and Footer.`}
        collapsible
        action={
          <AddButton
            onClick={() =>
              update('socials', [
                ...contact.socials,
                { label: 'Website', shortLabel: 'WB', url: '' },
              ])
            }
          >
            + Add Social
          </AddButton>
        }
      >
        <div className="space-y-4">
          {contact.socials.map((social, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-3">
                <Field label="Label">
                  <TextInput
                    value={social.label}
                    onChange={(e) => updateSocial(idx, 'label', e.target.value)}
                    placeholder="GitHub"
                  />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field label="Badge">
                  <TextInput
                    value={social.shortLabel}
                    onChange={(e) =>
                      updateSocial(idx, 'shortLabel', e.target.value)
                    }
                    placeholder="GH"
                    maxLength={3}
                  />
                </Field>
              </div>
              <div className="md:col-span-5">
                <Field label="URL">
                  <TextInput
                    value={social.url}
                    onChange={(e) => updateSocial(idx, 'url', e.target.value)}
                    placeholder="https://github.com/..."
                  />
                </Field>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <DangerButton
                  className="py-3 px-4 rounded-xl w-full md:w-auto"
                  onClick={() =>
                    update(
                      'socials',
                      contact.socials.filter((_, i) => i !== idx),
                    )
                  }
                >
                  Delete
                </DangerButton>
              </div>
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard title="Footer" collapsible>
        <Field label="Footer Tagline">
          <TextInput
            value={footer.tagline}
            onChange={(e) =>
              onChangeFooter({ ...footer, tagline: e.target.value })
            }
            placeholder="Building the future of the web, one component at a time."
          />
        </Field>
      </AdminCard>
    </div>
  );
};

export default ContactEditor;
