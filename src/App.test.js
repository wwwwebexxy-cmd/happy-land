import fs from 'fs';
import path from 'path';
import { render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the Happy Land Baqala landing page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Your Trusted Neighbourhood Grocery Store/i })).toBeInTheDocument();
  const header = screen.getByRole('banner');
  expect(within(header).getByRole('link', { name: /Happy Land Grocery home/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: '24/7 Free Delivery' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: 'Run properly, or not worth running' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Waste Reduction' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Responsible Sourcing' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Regulatory Compliance' })).toBeInTheDocument();
  expect(screen.getByTitle('Map showing Happy Land Baqala in Abu Dhabi')).toHaveAttribute(
    'src',
    expect.stringContaining('24.475858688354492,54.38092803955078')
  );
  expect(screen.queryByText('happylandgrocery.com')).not.toBeInTheDocument();
});

test('keeps the single-page navigation and customer contact links connected', () => {
  const { container } = render(<App />);
  const header = screen.getByRole('banner');
  const mainNavigation = within(header).getByRole('navigation', { name: 'Main navigation' });

  ['home', 'about', 'products', 'services', 'contact'].forEach((sectionId) => {
    expect(container.querySelector(`#${sectionId}`)).toBeInTheDocument();
    expect(within(mainNavigation).getByRole('link', {
      name: new RegExp(`^${sectionId}$`, 'i'),
    })).toHaveAttribute('href', `#${sectionId}`);
  });

  expect(container.querySelectorAll('.product-category-card')).toHaveLength(4);
  expect(container.querySelector('a[href="tel:+97126668373"]')).toBeInTheDocument();
  expect(container.querySelector('a[href^="https://wa.me/971508228373"]')).toBeInTheDocument();
  expect(container.querySelector('a[href^="https://www.google.com/maps/dir/"]')).toBeInTheDocument();
});

test('uses only local image files that exist in the Happy Land public assets folder', () => {
  const { container } = render(<App />);
  const localImageSources = new Set(
    Array.from(container.querySelectorAll('img'))
      .map((image) => image.getAttribute('src'))
      .filter((source) => source?.startsWith('/assets/'))
  );

  expect(localImageSources.size).toBe(11);
  localImageSources.forEach((source) => {
    const assetPath = path.join(process.cwd(), 'public', decodeURIComponent(source.slice(1)));
    expect(fs.existsSync(assetPath)).toBe(true);
  });
});
