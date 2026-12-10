import { render, screen } from '@testing-library/react';
import ContactPage from './page';

describe('/contact', () => {
  it('shows company contact details from content without placeholders', () => {
    const { container } = render(<ContactPage />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'info@RECSr.com' })).toHaveAttribute('href', 'mailto:info@RECSr.com');
    expect(screen.getByRole('link', { name: 'careers@RECSr.com' })).toHaveAttribute('href', 'mailto:careers@RECSr.com');
    expect(container.textContent).toContain('69 Chitimukulu Road');
    expect(container.textContent).not.toMatch(/XXX|\[\[TODO/);
  });
});
