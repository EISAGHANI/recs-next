import { validateContact } from '@/lib/contact';

const valid = {
  name: '  Jane Banda ',
  email: ' jane@example.org ',
  phone: '+260 97 123 4567',
  subject: 'Baseline survey',
  message: 'We need a baseline survey in Eastern Province.',
};

describe('validateContact', () => {
  it('accepts a valid message and trims fields', () => {
    const r = validateContact(valid);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.data.name).toBe('Jane Banda');
    expect(r.data.email).toBe('jane@example.org');
    expect(r.isBot).toBe(false);
  });

  it('rejects short name / bad email / 5001-char message with field errors', () => {
    const r = validateContact({ ...valid, name: 'J', email: 'not-an-email', message: 'x'.repeat(5001) });
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(Object.keys(r.errors).sort()).toEqual(['email', 'message', 'name']);
  });

  it('rejects too-short subject and message', () => {
    const r = validateContact({ name: 'Jane', email: 'jane@example.org', subject: 'Hi', message: 'short' });
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(r.errors.subject).toBeDefined();
    expect(r.errors.message).toBeDefined();
  });

  it('accepts a quick enquiry with only email and message', () => {
    const r = validateContact({ email: 'jane@example.org', message: 'Can you run a baseline survey for us?' });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.data.name).toBeUndefined();
    expect(r.data.subject).toBe('Website enquiry');
  });

  it('still requires a message', () => {
    const r = validateContact({ email: 'jane@example.org' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.message).toBeDefined();
  });

  it('phone is optional but rejects letters', () => {
    const { phone: _phone, ...noPhone } = valid;
    const withoutPhone = validateContact(noPhone);
    expect(withoutPhone.ok).toBe(true);
    if (withoutPhone.ok) expect(withoutPhone.data.phone).toBeUndefined();

    const bad = validateContact({ ...valid, phone: 'call me' });
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.errors.phone).toBeDefined();
  });

  it('flags honeypot as bot', () => {
    const r = validateContact({ ...valid, website: 'http://spam.example' });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.isBot).toBe(true);
  });

  it('rejects non-object input', () => {
    for (const input of [null, 'text', 42, ['a']]) {
      const r = validateContact(input);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.errors).toEqual({ message: 'Invalid request' });
    }
  });

  it('rejects non-string field values', () => {
    const r = validateContact({ ...valid, name: { first: 'Jane' } });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.name).toBeDefined();
  });
});

describe('validateContact: organisation and type of work', () => {
  const base = { name: 'Jane', email: 'jane@example.org', subject: 'Baseline survey', message: 'We need a baseline survey.' };

  it('accepts and returns organisation and a listed type of work', () => {
    const r = validateContact({ ...base, organisation: 'UNICEF', workType: 'Impact evaluation' });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.organisation).toBe('UNICEF');
      expect(r.data.workType).toBe('Impact evaluation');
    }
  });

  it('leaves both out when empty', () => {
    const r = validateContact({ ...base, organisation: '', workType: '' });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.data.organisation).toBeUndefined();
      expect(r.data.workType).toBeUndefined();
    }
  });

  it('rejects a type of work that is not in the list', () => {
    const r = validateContact({ ...base, workType: 'Anything' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.workType).toBeDefined();
  });

  it('rejects an over-long organisation', () => {
    const r = validateContact({ ...base, organisation: 'x'.repeat(151) });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.organisation).toBeDefined();
  });
});
