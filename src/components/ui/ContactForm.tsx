'use client';

import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { COMPANY } from '@/content';
import type { ContactErrors, ContactMessage } from '@/lib/contact';
import { cn } from '@/lib/utils';

type FieldName = keyof ContactMessage;
type Status = 'idle' | 'sending' | 'success' | 'error' | 'invalid';

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '', website: '' };

const FIELDS: {
  name: FieldName;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea';
  required: boolean;
  placeholder: string;
  autoComplete?: string;
}[] = [
  { name: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Your name', autoComplete: 'name' },
  { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@organisation.org', autoComplete: 'email' },
  { name: 'phone', label: 'Phone Number', type: 'tel', required: false, placeholder: '+260 …', autoComplete: 'tel' },
  { name: 'subject', label: 'Subject', type: 'text', required: true, placeholder: 'How can we help?' },
  { name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Tell us about your project or enquiry…' },
];

const inputClass = (invalid: boolean) =>
  cn(
    'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent',
    invalid ? 'border-red-500' : 'border-gray-300',
  );

export default function ContactForm() {
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const errorCount = FIELDS.filter((f) => errors[f.name]).length;

  // After the server rejects fields, move focus to the first one so keyboard and
  // screen-reader users land where the problem is.
  useEffect(() => {
    if (status !== 'invalid') return;
    const first = FIELDS.find((f) => errors[f.name]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${first.name}`)?.focus();
  }, [status, errors]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData(EMPTY);
        return;
      }

      if (response.status === 400) {
        const data = (await response.json().catch(() => ({}))) as { errors?: ContactErrors };
        setErrors(data.errors ?? {});
        setStatus('invalid');
        return;
      }

      setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status !== 'idle' && status !== 'sending') setStatus('idle');
    if (errors[name as FieldName]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FIELDS.map((field) => {
          const error = errors[field.name];
          const errorId = `${field.name}-error`;
          const common = {
            id: field.name,
            name: field.name,
            value: formData[field.name],
            onChange: handleChange,
            required: field.required,
            placeholder: field.placeholder,
            autoComplete: field.autoComplete,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? errorId : undefined,
            className: inputClass(Boolean(error)),
          };
          return (
            <div key={field.name} className={field.type === 'textarea' ? 'md:col-span-2' : undefined}>
              <label htmlFor={field.name} className="block text-sm font-semibold text-gray-700 mb-2">
                {field.label}
                {field.required && ' *'}
              </label>
              {field.type === 'textarea' ? (
                <textarea {...common} rows={6} className={cn(common.className, 'resize-y')} />
              ) : (
                <input {...common} type={field.type} />
              )}
              {error && (
                <p id={errorId} className="mt-1 text-sm text-red-600">
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Honeypot: hidden from people, filled in by naive bots. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full md:w-auto bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center"
      >
        {status === 'sending' ? (
          'Sending…'
        ) : (
          <>
            Send Message
            <Send size={20} className="ml-2" aria-hidden="true" />
          </>
        )}
      </button>

      <div role="status" aria-live="polite">
        {status === 'success' && (
          <p className="text-green-700 font-semibold">
            Message sent successfully! We&apos;ll get back to you soon.
          </p>
        )}
        {status === 'invalid' && errorCount > 0 && (
          <p className="text-red-600 font-semibold">
            Please correct {errorCount} {errorCount === 1 ? 'field' : 'fields'} highlighted above.
          </p>
        )}
        {status === 'error' && (
          <p className="text-red-600 font-semibold">
            Sorry, we couldn&apos;t send your message. Please try again later or email us at{' '}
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
