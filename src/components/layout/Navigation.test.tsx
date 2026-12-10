import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navigation from '@/components/layout/Navigation';

let pathname = '/';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

describe('Navigation (desktop)', () => {
  beforeEach(() => {
    pathname = '/';
  });

  it('renders top-level links from NAVIGATION', () => {
    render(<Navigation />);
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
  });

  it('dropdown toggles with its button, sets aria-expanded and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<Navigation />);
    const toggle = screen.getByRole('button', { name: /sectors menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('link', { name: 'Health' })).not.toBeInTheDocument();

    toggle.focus();
    await user.keyboard('{Enter}');
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Health' })).toHaveAttribute('href', '/sectors#health');

    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });

  it('marks the active section, including nested pages', () => {
    pathname = '/countries/kenya';
    render(<Navigation />);
    expect(screen.getByRole('link', { name: 'Countries' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
  });
});

describe('Navigation (mobile)', () => {
  it('reaches every sector and country link after expanding groups, and calls onClose on click', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Navigation isMobile onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: /sectors menu/i }));
    await user.click(screen.getByRole('button', { name: /countries menu/i }));
    const nav = screen.getByRole('navigation');
    for (const name of ['Health', 'Education', 'Water, Sanitation and Hygiene', 'Climate and Disaster Resilience', 'Pakistan', 'Kenya']) {
      expect(within(nav).getByRole('link', { name })).toBeInTheDocument();
    }
    await user.click(within(nav).getByRole('link', { name: 'Kenya' }));
    expect(onClose).toHaveBeenCalled();
  });
});
