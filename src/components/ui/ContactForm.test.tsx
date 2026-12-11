import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactForm from '@/components/ui/ContactForm';

async function fillValid(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/full name/i), 'Jane Banda');
  await user.type(screen.getByLabelText(/email address/i), 'jane@example.org');
  await user.type(screen.getByLabelText(/subject/i), 'Baseline survey');
  await user.type(screen.getByLabelText(/message/i), 'We need a baseline survey.');
}

function mockFetch(status: number, body: unknown) {
  const fn = vi.fn(async () => new Response(JSON.stringify(body), { status }));
  vi.stubGlobal('fetch', fn);
  return fn;
}

describe('ContactForm', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('shows field errors returned by a 400', async () => {
    mockFetch(400, { errors: { email: 'Please enter a valid email address.' } });
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toHaveAttribute('aria-invalid', 'true');
  });

  it('announces field errors and moves focus to the first invalid field', async () => {
    mockFetch(400, { errors: { subject: 'Subject is too short.', email: 'Please enter a valid email address.' } });
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByRole('status')).toHaveTextContent(/please correct 2 fields/i);
    expect(screen.getByLabelText(/email address/i)).toHaveFocus();
  });

  it('keeps input and shows fallback email on server error', async () => {
    mockFetch(503, { error: 'The contact form is not available right now.' });
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    const link = await screen.findByRole('link', { name: 'info@recs.network' });
    expect(link).toHaveAttribute('href', 'mailto:info@recs.network');
    expect(screen.getByLabelText(/full name/i)).toHaveValue('Jane Banda');
    expect(screen.queryByText(/sent successfully/i)).not.toBeInTheDocument();
  });

  it('shows fallback email when the network fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new TypeError('offline'); }));
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByRole('link', { name: 'info@recs.network' })).toBeInTheDocument();
  });

  it('shows a thank-you screen that persists, then lets the user send another', async () => {
    const fetchMock = mockFetch(200, { message: 'Message sent' });
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByRole('heading', { name: /thank you, jane/i })).toBeInTheDocument();
    expect(screen.getByText(/within 2 working days/i)).toBeInTheDocument();
    const sent = JSON.parse((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(sent).toMatchObject({ name: 'Jane Banda', website: '' });
    await new Promise((r) => setTimeout(r, 3200));
    expect(screen.getByRole('heading', { name: /thank you/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /send another message/i }));
    expect(screen.getByLabelText(/full name/i)).toHaveValue('');
  }, 10_000);

  it('disables submit while sending', async () => {
    let resolve!: (r: Response) => void;
    vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>((r) => { resolve = r; })));
    const user = userEvent.setup();
    render(<ContactForm />);
    await fillValid(user);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByRole('button', { name: /sending/i })).toBeDisabled();
    resolve(new Response('{}', { status: 200 }));
    expect(await screen.findByRole('heading', { name: /thank you/i })).toBeInTheDocument();
  });

  it('has a hidden honeypot field', () => {
    const { container } = render(<ContactForm />);
    const honeypot = container.querySelector('input[name="website"]');
    expect(honeypot).not.toBeNull();
    expect(honeypot).toHaveAttribute('tabindex', '-1');
  });
});
