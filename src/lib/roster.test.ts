import { ROSTER_LIMITS, ROSTER_ROLES, validateRoster } from '@/lib/roster';

const fields = {
  name: 'Amina Khan',
  phone: '+92 300 1234567',
  email: 'amina@example.org',
  location: 'Swat, Khyber Pakhtunkhwa',
  languages: 'Urdu, Pashto, English',
  role: 'Enumerator',
  experience: '4',
};
const cv = { name: 'amina-cv.pdf', size: 120_000 };

describe('validateRoster', () => {
  it('accepts a complete registration and trims fields', () => {
    const r = validateRoster({ ...fields, name: '  Amina Khan ' }, cv);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.data.name).toBe('Amina Khan');
    expect(r.data.experience).toBe(4);
    expect(r.isBot).toBe(false);
  });

  it('requires every field and a CV', () => {
    const r = validateRoster({}, null);
    expect(r.ok).toBe(false);
    if (r.ok) return;
    expect(Object.keys(r.errors).sort()).toEqual(
      ['cv', 'email', 'experience', 'languages', 'location', 'name', 'phone', 'role'].sort(),
    );
  });

  it('only accepts listed roles', () => {
    expect(ROSTER_ROLES).toContain('Enumerator');
    const r = validateRoster({ ...fields, role: 'Astronaut' }, cv);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors.role).toBeDefined();
  });

  it('rejects non-integer or out-of-range experience', () => {
    for (const experience of ['-1', '2.5', 'ten', '61']) {
      const r = validateRoster({ ...fields, experience }, cv);
      expect(r.ok).toBe(false);
    }
  });

  it('rejects CVs of the wrong type, empty or too large', () => {
    for (const bad of [
      { name: 'cv.exe', size: 100 },
      { name: 'cv.pdf', size: 0 },
      { name: 'cv.docx', size: ROSTER_LIMITS.cvMaxBytes + 1 },
    ]) {
      const r = validateRoster(fields, bad);
      expect(r.ok).toBe(false);
      if (!r.ok) expect(r.errors.cv).toBeDefined();
    }
    expect(validateRoster(fields, { name: 'CV.DOCX', size: 10 }).ok).toBe(true);
    expect(validateRoster(fields, { name: 'cv.doc', size: 10 }).ok).toBe(true);
  });

  it('flags the honeypot as a bot', () => {
    const r = validateRoster({ ...fields, website: 'spam' }, cv);
    expect(r.ok && r.isBot).toBe(true);
  });
});
