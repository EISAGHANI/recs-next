'use client';

import { useId, useState } from 'react';
import { Send } from 'lucide-react';
import { COMPANY } from '@/content';
import type { ContactErrors } from '@/lib/contact';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'invalid';

const EMPTY = { email: '', message: '', website: '' };

/** Compact enquiry form (email + message) that delivers to the company inbox via /api/contact. */
export default function EnquiryBox() {
  const id = useId();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [errorText, setErrorText] = useState('');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status !== 'sending') setStatus('idle');
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
        setForm(EMPTY);
        return;
      }
      if (res.status === 400) {
        const data = (await res.json().catch(() => ({}))) as { errors?: ContactErrors };
        setErrorText(Object.values(data.errors ?? {}).filter(Boolean).join(' ') || 'Please check your details.');
        setStatus('invalid');
        return;
      }
      setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  const field =
    'w-full rounded-md border border-white/20 bg-white/10 px-3 py-2 text-white placeholder:text-white/50 focus:border-secondary-400 focus:outline-none focus:ring-2 focus:ring-secondary-400';

  return (
    <form onSubmit={onSubmit} className="rounded-xl bg-primary-900 p-6 text-white shadow-lg ring-1 ring-white/10">
      <h2 className="text-lg font-semibold">Send us an enquiry</h2>
      <p className="mt-1 text-sm text-white/70">We reply from {COMPANY.email}.</p>
      <div className="mt-4 space-y-3">
        <div>
          <label htmlFor={`${id}-email`} className="mb-1 block text-sm font-medium">
            Your email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@organisation.org"
            value={form.email}
            onChange={onChange}
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-message`} className="mb-1 block text-sm font-medium">
            How can we help?
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            required
            rows={3}
            placeholder="Tell us briefly about your study or evaluation"
            value={form.message}
            onChange={onChange}
            className={`${field} resize-y`}
          />
        </div>
        {/* Honeypot: hidden from people, filled in by naive bots. */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor={`${id}-website`}>Website</label>
          <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-secondary-500 px-4 py-2 font-semibold text-primary-900 transition hover:bg-secondary-400 disabled:opacity-50"
        >
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
          {status !== 'sending' && <Send size={16} aria-hidden="true" />}
        </button>
      </div>
      <div role="status" aria-live="polite" className="mt-3 text-sm">
        {status === 'success' && <p className="text-secondary-400">Thank you. We&apos;ll be in touch soon.</p>}
        {status === 'invalid' && <p className="text-red-300">{errorText}</p>}
        {status === 'error' && (
          <p className="text-red-300">
            Sorry, that didn&apos;t send. Please email{' '}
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
