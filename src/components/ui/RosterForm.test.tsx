import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RosterForm from '@/components/ui/RosterForm';

function mockFetch(status: number, body: unknown) {
  const fn = vi.fn(async () => new Response(JSON.stringify(body), { status }));
  vi.stubGlobal('fetch', fn);
  return fn;
}

const SUMMARY = 'Enumerator with four years of household survey work in Swat.';

async function fill(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/full name/i), 'Amina Khan');
  await user.type(screen.getByLabelText(/phone/i), '+92 300 1234567');
  await user.type(screen.getByLabelText(/email/i), 'amina@example.org');
  await user.type(screen.getByLabelText(/district and province/i), 'Swat, KP');
  await user.type(screen.getByLabelText(/languages spoken/i), 'Urdu, Pashto');
  await user.selectOptions(screen.getByLabelText(/role/i), 'Enumerator');
  await user.type(screen.getByLabelText(/years of experience/i), '4');
  await user.type(screen.getByLabelText(/summary of your profile/i), SUMMARY);
  await user.upload(screen.getByLabelText(/upload your cv/i), new File(['%PDF'], 'cv.pdf', { type: 'application/pdf' }));
}

// jsdom's constraint validation ignores files set by user.upload, so submit the form directly.
const submit = () => fireEvent.submit(screen.getByRole('button', { name: /register/i }).closest('form')!);

describe('RosterForm', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('posts multipart form data with the CV to /api/roster', async () => {
    const fetchFn = mockFetch(200, { message: 'Registration received' });
    const user = userEvent.setup();
    render(<RosterForm />);
    await fill(user);
    submit();
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/thank you/i));
    const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/roster');
    const body = init.body as FormData;
    expect(body.get('name')).toBe('Amina Khan');
    expect(body.get('role')).toBe('Enumerator');
    expect(body.get('summary')).toBe(SUMMARY);
    expect((body.get('cv') as File).name).toBe('cv.pdf');
  });

  it('shows field errors from a 400 and marks the field invalid', async () => {
    mockFetch(400, { errors: { cv: 'Your CV must be a PDF, DOC or DOCX file.' } });
    const user = userEvent.setup();
    render(<RosterForm />);
    await fill(user);
    submit();
    expect(await screen.findByText('Your CV must be a PDF, DOC or DOCX file.')).toBeInTheDocument();
    expect(screen.getByLabelText(/upload your cv/i)).toHaveAttribute('aria-invalid', 'true');
  });

  it('points to the inbox when sending fails', async () => {
    mockFetch(502, { error: 'x' });
    const user = userEvent.setup();
    render(<RosterForm />);
    await fill(user);
    submit();
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('info@recs.network'));
  });
});
