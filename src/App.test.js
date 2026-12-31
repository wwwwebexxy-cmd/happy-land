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
    expect.stringContaining('AL%20NAHYAN%20CAMP%20AREA%2C%0ABehind%20Mobile%20Phone%20Market%0ADiffence%20Road')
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
  const citiGateCard = container.querySelector('#product-citi-gate-market');
  expect(citiGateCard).toHaveTextContent('Citi Gate Market');
  expect(citiGateCard).toHaveTextContent('sister concern of Happy Land');
  expect(citiGateCard.querySelector('img')).toHaveAttribute(
    'src',
    '/assets/WhatsApp%20Image%202026-12-31%20at%205.12.08%20PM%20(1).jpeg'
  );
  expect(citiGateCard).not.toHaveTextContent(/Contact details|Telephone:|Mobile:|WhatsApp:|AL NAHYAN CAMP AREA/);
  expect(citiGateCard.querySelector('a[href^="tel:"]')).not.toBeInTheDocument();
  expect(citiGateCard.querySelector('a[href^="https://wa.me/"]')).not.toBeInTheDocument();
  expect(citiGateCard.querySelector('a[href^="https://www.google.com/maps/"]')).not.toBeInTheDocument();
  expect(container.querySelector('#product-ready-meals')).not.toBeInTheDocument();
  expect(container.querySelectorAll('.about-visual-grid .about-image-card')).toHaveLength(1);
  expect(container.querySelector('.about-visual-grid')).not.toHaveTextContent('Ready Meals');
  const phoneCard = container.querySelector('.contact-details .contact-detail-phone');
  const whatsappCard = container.querySelector('.contact-details .contact-detail-whatsapp');
  const telephoneLinks = container.querySelectorAll('a[href="tel:+97126668373"]');
  expect(telephoneLinks.length).toBeGreaterThan(0);
  expect(phoneCard).toBeInTheDocument();
  expect(phoneCard).toHaveTextContent('Telephone: 02-6668373');
  expect(phoneCard).toHaveTextContent('Mobile: 050 822 83 73');
  expect(phoneCard.querySelector('a[href="tel:+97126668373"]')).toHaveTextContent('02-6668373');
  expect(phoneCard.querySelector('a[href="tel:+971508228373"]')).toHaveTextContent('050 822 83 73');
  const callServiceCard = Array.from(
    container.querySelectorAll('#services .service-types-grid .service-type-card')
  ).find((card) => card.querySelector('h3')?.textContent === 'Call the store');
  expect(callServiceCard.querySelector('a[href="tel:+97126668373"]')).toHaveTextContent('Telephone: 02-6668373');
  expect(callServiceCard.querySelector('a[href="tel:+971508228373"]')).toHaveTextContent('Mobile: 050 822 83 73');
  expect(within(header).getByRole('link', { name: /Call Happy Land at 050 822 83 73/i })).toHaveAttribute(
    'href',
    'tel:+971508228373'
  );
  const footerContactRows = Array.from(container.querySelectorAll('.footer-contact a'));
  expect(footerContactRows[0]).toHaveAttribute('href', 'tel:+97126668373');
  expect(footerContactRows[0]).toHaveTextContent('Tel: 02-6668373');
  expect(footerContactRows[1]).toHaveAttribute('href', 'tel:+971508228373');
  expect(footerContactRows[1]).toHaveTextContent('Mob: 050 822 83 73');
  expect(footerContactRows[1].querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  expect(footerContactRows[2].getAttribute('href')).toMatch(/^https:\/\/wa\.me\/971545008373/);
  expect(whatsappCard).toBeInTheDocument();
  expect(phoneCard).not.toContainElement(whatsappCard);
  const whatsappLinks = whatsappCard.querySelectorAll('a[target="_blank"][href^="https://wa.me/"]');
  expect(whatsappLinks).toHaveLength(1);
  expect(whatsappLinks[0].getAttribute('href')).toMatch(/^https:\/\/wa\.me\/971545008373/);
  expect(whatsappCard).toHaveTextContent('WhatsApp: 054 500 83 73');
  Array.from(container.querySelectorAll('a[href^="https://wa.me/"]')).forEach((link) => {
    expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/971545008373/);
  });
  expect(container.querySelectorAll('a[href="#products"]')).toHaveLength(5);
  expect(screen.getAllByRole('link', { name: /Order on WhatsApp/ })).toHaveLength(3);
  expect(screen.getByRole('heading', { level: 4, name: 'Free, always' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 4, name: '24 hours, 7 days' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 4, name: 'Straight to your door' })).toBeInTheDocument();
  expect(container.querySelector('a[href^="https://www.google.com/maps/dir/"]')).toBeInTheDocument();
  expect(container.querySelector('.delivery-highlight-image')).toHaveAttribute('src', '/assets/happy-land-delivery-new.jpeg');
});

test('uses the requested colors for every Order Now button', () => {
  const { container } = render(<App />);
  const orderNowLinks = Array.from(container.querySelectorAll('a')).filter(
    (link) => link.textContent.replace(/\s+/g, ' ').trim() === 'Order Now'
  );
  const homePageStyles = fs.readFileSync(
    path.join(process.cwd(), 'src', 'pages', 'HomePage', 'HomePage.css'),
    'utf8'
  );

  expect(orderNowLinks).toHaveLength(3);
  expect(orderNowLinks.every((link) => link.getAttribute('href') === '#products')).toBe(true);
  expect(container.querySelector('.hero-actions .button-primary')).toBeInTheDocument();
  expect(container.querySelectorAll('.delivery-order-button')).toHaveLength(2);
  expect(homePageStyles).toMatch(/\.hero-actions \.button-primary\s*\{[^}]*background:\s*#b5cd3c/i);
  expect(homePageStyles).toMatch(/\.hero-actions \.button-primary:hover\s*\{[^}]*background:\s*#96b12f/i);
  expect(homePageStyles).toMatch(/\.delivery-order-button\s*\{[^}]*background:\s*#b5cd3c/i);
  expect(homePageStyles).toMatch(/\.delivery-order-button:hover\s*\{[^}]*background:\s*#96b12f/i);
  expect(homePageStyles).toMatch(/\.hero-actions \.button-primary:active,\s*\.delivery-order-button:active\s*\{[^}]*background:\s*#96b12f/i);
});

test('uses only local image files that exist in the Happy Land public assets folder', () => {
  const { container } = render(<App />);
  const localImageSources = new Set(
    Array.from(container.querySelectorAll('img'))
      .map((image) => image.getAttribute('src'))
      .filter((source) => source?.startsWith('/assets/'))
  );

  expect(localImageSources.size).toBe(12);
  localImageSources.forEach((source) => {
    const assetPath = path.join(process.cwd(), 'public', decodeURIComponent(source.slice(1)));
    expect(fs.existsSync(assetPath)).toBe(true);
  });
});
