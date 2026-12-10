import { render, screen } from '@testing-library/react';
import CardGrid, { iconFor } from '@/components/page/CardGrid';
import type { IconName } from '@/content/types';

const ICONS: IconName[] = [
  'search',
  'database',
  'bar-chart',
  'activity',
  'wrench',
  'clipboard-check',
  'heart-pulse',
  'graduation-cap',
  'sprout',
  'trending-up',
];

describe('CardGrid', () => {
  it('renders one link per item with its href and title', () => {
    render(
      <CardGrid
        items={[
          { href: '/services/a', title: 'Alpha', summary: 'First', icon: 'search' },
          { href: '/services/b', title: 'Beta', summary: 'Second', image: { src: '/x.jpg', alt: 'An image' } },
        ]}
      />,
    );
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute('href', '/services/a');
    expect(links[0]).toHaveTextContent('Alpha');
    expect(links[1]).toHaveAttribute('href', '/services/b');
    expect(screen.getByAltText('An image')).toBeInTheDocument();
  });

  it.each(ICONS)('iconFor returns a component for %s', (name) => {
    expect(iconFor(name)).toBeTruthy();
  });
});
