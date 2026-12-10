import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EnquiryBox from '@/components/ui/EnquiryBox';

function mockFetch(status: number, body: unknown) {
  const fn = vi.fn(async () => new Response(JSON.stringify(body), { status }));
  vi.stubGlobal('fetch', fn);
  return fn;
}

describe('EnquiryBox', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('posts email and message to /api/contact and confirms', async () => {
    const fetchFn = mockFetch(200, { message: 'Message sent' });
    const user = userEvent.setup();
    render(<EnquiryBox />);
    expect(screen.getByRole('heading', { name: /send us an enquiry/i })).toBeInTheDocument();
    await user.type(screen.getByLabelText(/your email/i), 'jane@example.org');
    await user.type(screen.getByLabelText(/how can we help/i), 'We need an endline evaluation.');
    await user.click(screen.getByRole('button', { name: /send enquiry/i }));
    expect(await screen.findByRole('status')).toHaveTextContent(/thank you/i);
    const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/contact');
    expect(JSON.parse(init.body as string)).toEqual({
      email: 'jane@example.org',
      message: 'We need an endline evaluation.',
      website: '',
    });
  });

  it('shows the inbox address when sending fails', async () => {
    mockFetch(503, { error: 'not available' });
    const user = userEvent.setup();
    render(<EnquiryBox />);
    await user.type(screen.getByLabelText(/your email/i), 'jane@example.org');
    await user.type(screen.getByLabelText(/how can we help/i), 'We need an endline evaluation.');
    await user.click(screen.getByRole('button', { name: /send enquiry/i }));
    expect(await screen.findByRole('status')).toHaveTextContent('info@recs.network');
  });

  it('shows the server field error on a 400', async () => {
    mockFetch(400, { errors: { message: 'Message must be at least 10 characters.' } });
    const user = userEvent.setup();
    render(<EnquiryBox />);
    await user.type(screen.getByLabelText(/your email/i), 'jane@example.org');
    await user.type(screen.getByLabelText(/how can we help/i), 'Hi');
    await user.click(screen.getByRole('button', { name: /send enquiry/i }));
    expect(await screen.findByRole('status')).toHaveTextContent('Message must be at least 10 characters.');
  });
});
