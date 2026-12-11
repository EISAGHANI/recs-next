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
    'w-full rounded-md border-0 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#daa520]';

  return (
    <form onSubmit={onSubmit} className="rounded-2xl bg-[#0b3d7c] p-6 text-white shadow-lg md:p-8">
      <h2 className="text-lg font-semibold text-[#f2c14e]">Send us an enquiry</h2>
      <p className="mt-1 text-sm text-white/80">
        Your message goes to{' '}
        <a href={`mailto:${COMPANY.email}`} className="font-medium text-white underline-offset-2 hover:underline">
          {COMPANY.email}
        </a>
      </p>
      <div className="mt-4 space-y-3">
        <div>
          <label htmlFor={`${id}-email`} className="sr-only">
            Your email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Your email address"
            value={form.email}
            onChange={onChange}
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-message`} className="sr-only">
            How can we help?
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            required
            rows={4}
            placeholder="How can we help?"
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
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#daa520] px-6 py-3 font-semibold text-[#0b2a55] transition hover:bg-[#f2c14e] disabled:opacity-50"
        >
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
          {status !== 'sending' && <Send size={16} aria-hidden="true" />}
        </button>
      </div>
      <div role="status" aria-live="polite" className="mt-3 text-sm">
        {status === 'success' && <p className="text-secondary-400">Thank you. We&apos;ll reply {COMPANY.replyTime}.</p>}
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
