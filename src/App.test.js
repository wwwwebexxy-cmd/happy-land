import fs from 'fs';
import path from 'path';
import { StrictMode } from 'react';
import { act, render, screen, within } from '@testing-library/react';
import App from './App';
import { MAP_EMBED_URL, MAP_URL } from './data/siteInfo';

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
    MAP_EMBED_URL
  );
  expect(screen.queryByText('happylandgrocery.com')).not.toBeInTheDocument();
});

test('keeps the loader visible for 2000ms before fading out when the page is ready', () => {
  const readyStateDescriptor = Object.getOwnPropertyDescriptor(document, 'readyState');
  Object.defineProperty(document, 'readyState', { configurable: true, value: 'complete' });
  jest.useFakeTimers();
  const { container, unmount } = render(<StrictMode><App /></StrictMode>);

  try {
    const loader = container.querySelector('.site-loader');
    expect(loader).toBeInTheDocument();

    act(() => jest.advanceTimersByTime(1999));
    expect(loader).not.toHaveClass('is-fading');

    act(() => jest.advanceTimersByTime(1));
    expect(loader).toHaveClass('is-fading');
    expect(loader).toBeInTheDocument();

    act(() => jest.advanceTimersByTime(300));
    expect(container.querySelector('.site-loader')).not.toBeInTheDocument();
  } finally {
    unmount();
    jest.clearAllTimers();
    jest.useRealTimers();
    if (readyStateDescriptor) {
      Object.defineProperty(document, 'readyState', readyStateDescriptor);
    } else {
      delete document.readyState;
    }
  }
});

test('keeps the loader visible past 2000ms until the window load event', () => {
  const readyStateDescriptor = Object.getOwnPropertyDescriptor(document, 'readyState');
  Object.defineProperty(document, 'readyState', { configurable: true, value: 'loading' });
  jest.useFakeTimers();
  const { container, unmount } = render(<StrictMode><App /></StrictMode>);

  try {
    const loader = container.querySelector('.site-loader');
    act(() => jest.advanceTimersByTime(2200));
    expect(loader).toBeInTheDocument();
    expect(loader).not.toHaveClass('is-fading');

    act(() => window.dispatchEvent(new Event('load')));
    expect(loader).toHaveClass('is-fading');
    act(() => jest.advanceTimersByTime(300));
    expect(container.querySelector('.site-loader')).not.toBeInTheDocument();
  } finally {
    unmount();
    jest.clearAllTimers();
    jest.useRealTimers();
    if (readyStateDescriptor) {
      Object.defineProperty(document, 'readyState', readyStateDescriptor);
    } else {
      delete document.readyState;
    }
  }
});

test('preloads the existing scooter image used by the loading screen', () => {
  const documentMarkup = fs.readFileSync(path.join(process.cwd(), 'public', 'index.html'), 'utf8');
  const { container } = render(<App />);
  const scooter = container.querySelector('.site-loader-scooter');

  expect(documentMarkup).toMatch(/<link\s+rel="preload"\s+as="image"\s+href="%PUBLIC_URL%\/assets\/happy-land-loading-scooter\.png"\s*\/>/i);
  expect(scooter).toHaveAttribute('src', '/assets/happy-land-loading-scooter.png');
  expect(scooter).toHaveAttribute('loading', 'eager');
  expect(scooter).toHaveAttribute('fetchpriority', 'high');
});

test('sizes the existing loader scooter responsively on tablet and mobile', () => {
  const appStyles = fs.readFileSync(path.join(process.cwd(), 'src', 'App.css'), 'utf8');

  expect(appStyles).toMatch(/\.site-loader-scooter\s*\{[^}]*object-fit:\s*contain;/i);
  expect(appStyles).toMatch(/\.site-loader-rider\s*\{[^}]*place-items:\s*center;/i);
  expect(appStyles).toMatch(/@media\s*\(max-width:\s*768px\)\s*\{\s*\.site-loader-scooter\s*\{\s*width:\s*min\(240px,\s*calc\(50vw\s*-\s*3px\),\s*calc\(100vw\s*-\s*48px\)\);/i);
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
  expect(Array.from(container.querySelectorAll('a[href^="https://www.google.com/maps"]')).some((link) => link.href === MAP_URL)).toBe(true);
  expect(container.querySelector('.delivery-highlight-image')).toHaveAttribute('src', '/assets/happy-land-delivery-new.jpeg');
});

test('uses the verified coordinates for every map and displayed address link', () => {
  const { container } = render(<App />);
  const addressLinks = Array.from(container.querySelectorAll(
    '.about-address-link, .kitchen-service-address, .contact-detail-location, .footer-contact-address'
  )).map((element) => element.closest('a'));
  const mapLinks = Array.from(container.querySelectorAll('a[href^="https://www.google.com/maps"]'));

  expect(MAP_URL).toBe('https://www.google.com/maps?q=24.475858688354492,54.38092803955078&z=17&hl=en');
  expect(MAP_EMBED_URL).toBe('https://www.google.com/maps?q=24.475858688354492,54.38092803955078&z=17&output=embed');
  expect(container.querySelector('.contact-map iframe')).toHaveAttribute('src', MAP_EMBED_URL);
  expect(addressLinks).toHaveLength(4);
  expect(mapLinks.length).toBeGreaterThanOrEqual(addressLinks.length);

  [...addressLinks, ...mapLinks].forEach((link) => {
    expect(link).toHaveAttribute('href', MAP_URL);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link.rel.split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
  });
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

test('uses a responsive 4-2-1 grid for product cards', () => {
  const homePageStyles = fs.readFileSync(
    path.join(process.cwd(), 'src', 'pages', 'HomePage', 'HomePage.css'),
    'utf8'
  );

  expect(homePageStyles).toMatch(/\.product-categories-grid\s*\{\s*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\);/i);
  expect(homePageStyles).toMatch(/@media\s*\(min-width:\s*1400px\)\s*\{\s*\.product-categories-grid\s*\{\s*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\);/i);
  expect(homePageStyles).toMatch(/@media\s*\(max-width:\s*767px\)\s*\{\s*\.product-categories-grid\s*\{\s*grid-template-columns:\s*1fr;/i);
});

test('keeps the hero overlay while filling the responsive image area', () => {
  const homePageStyles = fs.readFileSync(
    path.join(process.cwd(), 'src', 'pages', 'HomePage', 'HomePage.css'),
    'utf8'
  );

  const tabletHeroRules = homePageStyles
    .split(/@media\s*\(max-width:\s*1024px\)/i)[1]
    .split(/@media\s*\(max-width:\s*900px\)/i)[0];

  expect(homePageStyles).toMatch(/\.hero-section\s*\{[^}]*position:\s*relative;[^}]*overflow:\s*hidden;/i);
  expect(homePageStyles).toMatch(/\.hero-visual\s*\{[^}]*position:\s*absolute;[^}]*inset:\s*0;/i);
  expect(homePageStyles).toMatch(/\.hero-copy\s*\{[^}]*position:\s*relative;[^}]*z-index:\s*2;/i);
  expect(tabletHeroRules).toMatch(/\.hero-section\s*\{[^}]*min-height:\s*75vw;/i);
  expect(tabletHeroRules).not.toMatch(/flex-direction:\s*column|\.hero-visual\s*\{[^}]*position:\s*relative/i);
  expect(homePageStyles).toMatch(/@media\s*\(max-width:\s*1024px\)\s*\{[\s\S]*?\.hero-photo img,\s*\.hero-slide-image\s*\{[^}]*object-fit:\s*cover;/i);
  expect(homePageStyles).toMatch(/@media\s*\(max-width:\s*1024px\)\s*\{[\s\S]*?\.hero-slide-image,\s*\.hero-slide-image\.is-active\s*\{[^}]*transform:\s*none;/i);
  expect(homePageStyles).toMatch(/@media\s*\(max-width:\s*560px\)\s*\{[\s\S]*?\.hero-actions \.button\s*\{[^}]*min-height:\s*40px;[^}]*white-space:\s*nowrap;/i);
  expect(homePageStyles).toMatch(/@media\s*\(max-width:\s*560px\)\s*\{[\s\S]*?\.hero-image-caption\s*\{[^}]*min-height:\s*44px;/i);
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
