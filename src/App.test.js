import fs from 'fs';
import path from 'path';
import { render, screen, within } from '@testing-library/react';
import App from './App';

test('renders the Happy Land Baqala landing page', () => {
  const { container } = render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Your Trusted Neighbourhood Grocery Store/i })).toBeInTheDocument();
  const loader = container.querySelector('.site-loader');
  expect(loader).toBeInTheDocument();
  expect(loader.querySelector('.site-loader-logo')).toHaveAttribute('src', '/assets/happy-land-grocery-logo-new.png');
  expect(loader.querySelector('.site-loader-scooter')).toHaveAttribute('src', '/assets/happy-land-loading-scooter.png');
  expect(loader).toHaveTextContent('Loading...');
  expect(screen.getByRole('heading', { level: 2, name: '24/7 Free Delivery' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Free, always' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: '24 hours, 7 days' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Straight to your door' })).toBeInTheDocument();
  const header = screen.getByRole('banner');
  expect(within(header).getByRole('link', { name: /Happy Land Grocery home/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: '24/7 Free Delivery' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: 'Run properly, or not worth running' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Waste Reduction' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Responsible Sourcing' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Regulatory Compliance' })).toBeInTheDocument();
  expect(screen.queryByText(/Your everyday destination for fresh groceries/)).not.toBeInTheDocument();
  expect(container.querySelector('.hero-actions a[href="#products"]')).toHaveTextContent('Order Now');
  expect(screen.getByTitle('Map showing Happy Land Baqala in Abu Dhabi')).toHaveAttribute(
    'src',
    expect.stringContaining('AL%20NAHYAN%20CAMP%20AREA%20Behind%20Mobile%20Phone%20Market')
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

  expect(container.querySelectorAll('.product-category-card')).toHaveLength(3);
  expect(container.querySelector('#product-ready-meals')).not.toBeInTheDocument();
  expect(container.querySelectorAll('.about-visual-grid .about-image-card')).toHaveLength(1);
  expect(container.querySelector('.about-visual-grid')).not.toHaveTextContent('Ready Meals');
  const phoneCard = container.querySelector('.contact-details .contact-detail-phone');
  const whatsappCard = container.querySelector('.contact-details .contact-detail-whatsapp');
  const telephoneLinks = container.querySelectorAll('a[href="tel:+97126668373"]');
  expect(telephoneLinks.length).toBeGreaterThan(0);
  telephoneLinks.forEach((link) => {
    expect(link).toHaveTextContent(/^Tel: /);
    expect(link).not.toHaveTextContent(/Tel: Tel:/);
  });
  expect(phoneCard).toBeInTheDocument();
  expect(phoneCard).toHaveAttribute('href', 'tel:+97126668373');
  expect(phoneCard).toHaveTextContent('Tel: 02-6668373');
  expect(container.querySelector('.footer-contact a[href="tel:+97126668373"]')).toHaveTextContent('Tel: 02-6668373');
  expect(whatsappCard).toBeInTheDocument();
  expect(phoneCard).not.toContainElement(whatsappCard);
  const whatsappLinks = whatsappCard.querySelectorAll('a[target="_blank"][href^="https://wa.me/"]');
  expect(whatsappLinks).toHaveLength(2);
  expect(whatsappCard.querySelector('a[href="https://wa.me/971508228373"]')).toHaveTextContent('050 822 83 73');
  expect(whatsappCard.querySelector('a[href="https://wa.me/971545008373"]')).toHaveTextContent('054 500 83 73');
  expect(container.querySelectorAll('a[href="#products"]')).toHaveLength(4);
  expect(screen.getAllByRole('link', { name: /Order on WhatsApp/ })).toHaveLength(2);
  expect(container.querySelector('a[href^="https://www.google.com/maps/dir/"]')).toBeInTheDocument();
  expect(container.querySelector('.delivery-highlight-image')).toHaveAttribute('src', '/assets/happy-land-delivery-new.jpeg');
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
