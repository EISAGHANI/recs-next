'use client';

import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';
import { COMPANY } from '@/content';
import { ROSTER_LIMITS, ROSTER_ROLES, type RosterErrors, type RosterField } from '@/lib/roster';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'invalid';

const FIELDS: {
  name: Exclude<RosterField, 'cv' | 'role' | 'summary'>;
  label: string;
  type: 'text' | 'email' | 'tel' | 'number';
  autoComplete?: string;
  placeholder?: string;
}[] = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', placeholder: '+92 …' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'location', label: 'District and province or country', type: 'text', placeholder: 'e.g. Swat, Khyber Pakhtunkhwa' },
  { name: 'languages', label: 'Languages spoken', type: 'text', placeholder: 'e.g. Urdu, Pashto, English' },
  { name: 'experience', label: 'Years of experience', type: 'number' },
];

const inputClass = (invalid: boolean) =>
  cn(
    'w-full rounded-lg border px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-primary-500',
    invalid ? 'border-red-500' : 'border-gray-300',
  );

export default function RosterForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<RosterErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setErrors({});
    try {
      const form = e.currentTarget;
      const body = new FormData(form);
      // Attach the chosen file explicitly so it is sent even where FormData misses it.
      const file = (form.elements.namedItem('cv') as HTMLInputElement | null)?.files?.[0];
      if (file) body.set('cv', file);
      const res = await fetch('/api/roster', { method: 'POST', body });
      if (res.ok) {
        setStatus('success');
        formRef.current?.reset();
        return;
      }
      if (res.status === 400) {
        const data = (await res.json().catch(() => ({}))) as { errors?: RosterErrors };
        setErrors(data.errors ?? {});
        setStatus('invalid');
        return;
      }
      setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  const describe = (name: RosterField) =>
    errors[name] ? { 'aria-invalid': true as const, 'aria-describedby': `roster-${name}-error` } : {};

  const errorText = (name: RosterField) =>
    errors[name] && (
      <p id={`roster-${name}-error`} className="mt-1 text-sm text-red-600">
        {errors[name]}
      </p>
    );

  const label = (name: RosterField, text: string) => (
    <label htmlFor={`roster-${name}`} className="mb-2 block text-sm font-semibold text-gray-700">
      {text} *
    </label>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-6" encType="multipart/form-data">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.name}>
            {label(f.name, f.label)}
            <input
              id={`roster-${f.name}`}
              name={f.name}
              type={f.type}
              required
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              {...(f.type === 'number' ? { min: 0, max: 60, step: 1 } : {})}
              {...describe(f.name)}
              className={inputClass(Boolean(errors[f.name]))}
            />
            {errorText(f.name)}
          </div>
        ))}
        <div>
          {label('role', 'Role')}
          <select
            id="roster-role"
            name="role"
            required
            defaultValue=""
            {...describe('role')}
            className={inputClass(Boolean(errors.role))}
          >
            <option value="" disabled>
              Choose a role
            </option>
            {ROSTER_ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          {errorText('role')}
        </div>
        <div className="md:col-span-2">
          {label('summary', 'Summary of your profile')}
          <textarea
            id="roster-summary"
            name="summary"
            required
            rows={5}
            minLength={ROSTER_LIMITS.summary.min}
            maxLength={ROSTER_LIMITS.summary.max}
            placeholder="A few lines on your background, key skills and the kind of studies you have worked on."
            {...describe('summary')}
            className={cn(inputClass(Boolean(errors.summary)), 'resize-y')}
          />
          <p className="mt-1 text-sm text-gray-500">
            {ROSTER_LIMITS.summary.min}–{ROSTER_LIMITS.summary.max} characters.
          </p>
          {errorText('summary')}
        </div>
        <div className="md:col-span-2">
          {label('cv', 'Upload your CV')}
          <input
            id="roster-cv"
            name="cv"
            type="file"
            required
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            {...describe('cv')}
            className={cn(
              inputClass(Boolean(errors.cv)),
              'file:mr-4 file:rounded-md file:border-0 file:bg-primary-50 file:px-4 file:py-2 file:font-semibold file:text-primary-700',
            )}
          />
          <p className="mt-1 text-sm text-gray-500">PDF, DOC or DOCX, up to 4 MB.</p>
          {errorText('cv')}
        </div>
      </div>

      {/* Honeypot: hidden from people, filled in by naive bots. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="roster-website">Website</label>
        <input id="roster-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-8 py-4 font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === 'sending' ? 'Sending…' : 'Register'}
        {status !== 'sending' && <Upload size={20} aria-hidden="true" />}
      </button>

      <div role="status" aria-live="polite">
        {status === 'success' && (
          <p className="font-semibold text-green-700">
            Thank you for registering. We&apos;ll contact you when a suitable study comes up.
          </p>
        )}
        {status === 'invalid' && (
          <p className="font-semibold text-red-600">Please correct the fields highlighted above.</p>
        )}
        {status === 'error' && (
          <p className="font-semibold text-red-600">
            Sorry, we couldn&apos;t send your registration. Please email your CV to{' '}
            <a href={`mailto:${COMPANY.email}`} className="underline">
              {COMPANY.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
