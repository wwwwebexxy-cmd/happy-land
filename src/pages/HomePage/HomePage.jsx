import { useEffect, useRef, useState } from 'react';
import {
  FaArrowRight,
  FaCheck,
  FaClock,
  FaGift,
  FaLeaf,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaRecycle,
  FaShieldAlt,
  FaShoppingBasket,
  FaStore,
  FaTruck,
  FaWhatsapp,
} from 'react-icons/fa';
import {
  MAP_EMBED_URL,
  MAP_URL,
  MOBILE_DISPLAY,
  MOBILE_TEL,
  PHONE_DISPLAY,
  PHONE_TEL,
  STORE_ADDRESS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../../data/siteInfo';
import useSeo from '../../hooks/useSeo';
import { DEFAULT_CANONICAL_URL, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, DEFAULT_TITLE } from '../../seo/siteSeo';
import './HomePage.css';

const clientPhotos = {
  storefront: '/assets/happy-land-shop%20(1).jpeg',
  freshProduce: '/assets/happy-land-shop%20(2).jpeg',
  storeAisle: '/assets/happy-land-shop%20(3).jpeg',
  beverages: '/assets/happy-land-shop%20(4).jpeg',
  snackAisle: '/assets/happy-land-shop%20(5).jpeg',
  snackDisplay: '/assets/happy-land-shop%20(6).jpeg',
  bakeryAndPantry: '/assets/happy-land-shop%20(7).jpeg',
};

const categoryPhotos = {
  groceries: '/assets/happy-land-groceries-generated.jpg',
  household: '/assets/happy-land-household-generated.jpg',
};

const featuredAreas = [
  {
    id: 'featured-groceries',
    target: 'product-groceries',
    number: '01',
    eyebrow: 'The daily basket',
    title: 'Groceries',
    description: 'Staples, dairy, fresh produce, and packaged foods — the shelf you reach for first, restocked before you notice it is low.',
    subcategories: ['Pantry staples', 'Dairy & eggs', 'Fresh produce', 'Packaged foods'],
    image: categoryPhotos.groceries,
    alt: 'Fresh fruit, vegetables, eggs, and dairy displayed in a neighborhood grocery',
    linkLabel: 'Explore grocery categories',
  },
  {
    id: 'featured-household-essentials',
    target: 'product-household-essentials',
    number: '02',
    eyebrow: 'Everything else on the list',
    title: 'Household Essentials',
    description: 'Cleaning supplies, personal care, and baby items. Tobacco is stocked in full compliance with UAE regulations.',
    subcategories: ['Cleaning supplies', 'Personal care', 'Baby items', 'Tobacco (regulated)'],
    image: categoryPhotos.household,
    alt: 'Cleaning supplies, personal care, and baby care items on grocery shelves',
    linkLabel: 'Explore household essentials',
  },
];

const heroSlides = [
  {
    image: clientPhotos.storefront,
    alt: 'Happy Land Baqala storefront at night',
    caption: 'Welcome to Happy Land Baqala',
  },
  {
    image: '/assets/happy-land-storefront-new.jpeg',
    alt: 'Happy Land Baqala storefront exterior',
    caption: 'Visit Happy Land Baqala',
  },
];

const supportStages = [
  {
    number: '01',
    icon: <FaStore aria-hidden="true" />,
    title: 'A neighborhood store',
    text: 'A convenient local baqala serving residents and visitors in Abu Dhabi.',
  },
  {
    number: '02',
    icon: <FaCheck aria-hidden="true" />,
    title: 'Carefully selected products',
    text: 'Groceries and daily essentials chosen with quality and freshness in mind.',
  },
  {
    number: '03',
    icon: <FaWhatsapp aria-hidden="true" />,
    title: 'Personal service',
    text: 'Our friendly team is ready to help with product enquiries and WhatsApp orders.',
  },
];

const serviceTypes = [
  {
    icon: <FaStore aria-hidden="true" />,
    title: 'In-store shopping',
    text: 'Visit Happy Land Baqala for groceries, daily essentials, snacks, and household items.',
    image: '/assets/happy-land-storefront-new.jpeg',
    alt: 'Happy Land Baqala storefront in Abu Dhabi',
  },
  {
    icon: <FaWhatsapp aria-hidden="true" />,
    title: 'WhatsApp orders',
    text: 'Send an order request or ask our team about products through WhatsApp.',
    image: clientPhotos.snackAisle,
    alt: 'Grocery shelves inside Happy Land Baqala',
  },
  {
    icon: <FaPhoneAlt aria-hidden="true" />,
    title: 'Call the store',
    text: 'Call our Abu Dhabi store for enquiries by telephone or mobile.',
    image: clientPhotos.beverages,
    alt: 'Cold beverages and products on store shelves',
    contactLinks: [
      { href: `tel:${PHONE_TEL}`, label: `Telephone: ${PHONE_DISPLAY}` },
      { href: `tel:${MOBILE_TEL}`, label: `Mobile: ${MOBILE_DISPLAY}` },
    ],
  },
  {
    icon: <FaMapMarkerAlt aria-hidden="true" />,
    title: 'Find our location',
    text: 'Open our Google Maps directions for the store location in Abu Dhabi.',
    image: clientPhotos.bakeryAndPantry,
    alt: 'Packaged foods, snacks, and bakery products at Happy Land Baqala',
  },
];

const productCategories = [
  {
    id: 'product-groceries',
    title: 'Groceries',
    description: 'Staples, dairy, fresh produce, and packaged foods — the shelf you reach for first, restocked before you notice it is low.',
    image: categoryPhotos.groceries,
    alt: 'Fresh fruit, vegetables, eggs, and dairy displayed in a neighborhood grocery',
    icon: <FaShoppingBasket aria-hidden="true" />,
    subcategories: ['Pantry Staples', 'Dairy & Eggs', 'Fresh Produce', 'Packaged Foods'],
  },
  {
    id: 'product-beverages-snacks',
    title: 'Beverages & Snacks',
    description: 'A selection of local and international beverages, snacks, and confectionery.',
    image: clientPhotos.beverages,
    alt: 'Cold beverages and snacks available at Happy Land Baqala',
    icon: <FaWhatsapp aria-hidden="true" />,
    subcategories: ['Soft Drinks & Juices', 'Hot Beverages', 'Confectionery', 'Savoury Snacks'],
  },
  {
    id: 'product-household-essentials',
    title: 'Household Essentials',
    description: 'Everyday household products, cleaning supplies, personal care, and baby essentials.',
    image: clientPhotos.storeAisle,
    alt: 'Household and personal care products on shelves at Happy Land Baqala',
    icon: <FaStore aria-hidden="true" />,
    subcategories: ['Cleaning Supplies', 'Personal Care', 'Baby Items', 'Tobacco (regulated)'],
  },
  {
    id: 'product-citi-gate-market',
    title: 'Citi Gate Market',
    description: 'Citi Gate Market is a sister concern of Happy Land. Its supplied artwork identifies Citi Gate Mini Market and promotes free delivery.',
    image: '/assets/WhatsApp%20Image%202026-12-31%20at%205.12.08%20PM%20(1).jpeg',
    alt: 'Citi Gate Mini Market storefront, logo, and free delivery promotional artwork',
    icon: <FaStore aria-hidden="true" />,
    fullArtwork: true,
    subcategories: ['Citi Gate Mini Market', 'Free delivery'],
  },
];

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

const HomePage = () => {
  const pageRef = useRef(null);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  useSeo({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonicalUrl: DEFAULT_CANONICAL_URL,
    ogImage: DEFAULT_OG_IMAGE,
  });

  useEffect(() => {
    const page = pageRef.current;
    const reduceMotion = prefersReducedMotion();

    if (!page || reduceMotion || !('IntersectionObserver' in window)) return undefined;

    const revealItems = page.querySelectorAll('.motion-reveal');
    if (!revealItems.length) return undefined;

    page.classList.add('motion-ready');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });

    revealItems.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      page.classList.remove('motion-ready');
    };
  }, []);

  useEffect(() => {
    if (heroPaused || prefersReducedMotion()) return undefined;

    const slideTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActiveHeroSlide((current) => (current + 1) % heroSlides.length);
      }
    }, 6500);

    return () => window.clearInterval(slideTimer);
  }, [heroPaused]);

  return (
    <div className="happy-land-page" id="home" ref={pageRef}>
      <section
        className="hero-section"
        aria-labelledby="hero-title"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        onFocusCapture={() => setHeroPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHeroPaused(false);
        }}
      >
        <div
          className="hero-visual"
          role="group"
          aria-label="Happy Land Baqala shop photos"
        >
          <div className="hero-photo">
            {heroSlides.map((slide, index) => (
              <img
                className={`hero-slide-image hero-slide-image-${index + 1}${index === activeHeroSlide ? ' is-active' : ''}`}
                src={slide.image}
                alt={index === activeHeroSlide ? slide.alt : ''}
                aria-hidden={index !== activeHeroSlide}
                fetchPriority={index === activeHeroSlide ? 'high' : 'auto'}
                key={slide.image}
              />
            ))}
          </div>
        </div>
        <div className="hero-copy container">
          <div className="hero-copy-inner">
            <p className="hero-eyebrow">
              <span aria-hidden="true" />
              HAPPY LAND BAQALA · ABU DHABI
            </p>
            <h1 id="hero-title">Your Trusted Neighbourhood Grocery Store</h1>
            <div className="hero-actions">
              <a className="button button-primary" href="#products">
                Order Now <FaArrowRight aria-hidden="true" />
              </a>
              <a className="button button-outline" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp aria-hidden="true" /> Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="hero-image-caption">
          <span className="hero-caption-copy">{heroSlides[activeHeroSlide].caption}</span>
          <div className="hero-caption-controls" role="group" aria-label="Hero photos">
            {heroSlides.map((slide, index) => (
              <button
                className={`hero-slide-control${index === activeHeroSlide ? ' is-active' : ''}`}
                type="button"
                aria-label={`Show photo set ${index + 1}: ${slide.caption}`}
                aria-pressed={index === activeHeroSlide}
                onClick={() => setActiveHeroSlide(index)}
                key={slide.caption}
              />
            ))}
            <span className="hero-caption-mark">Happy Land</span>
          </div>
        </div>
      </section>

      <section className="delivery-promise-section" aria-labelledby="delivery-promise-title">
        <div className="container delivery-promise-grid">
          <div className="delivery-promise-copy">
            <p className="delivery-promise-badge"><FaClock aria-hidden="true" /> Every order, every hour</p>
            <h2 id="delivery-promise-title">
              <span>24/7</span>
              Free Delivery
            </h2>
            <p className="delivery-promise-description">
              Free delivery to your door, around the clock — no delivery fee and no minimum basket, whatever the hour.
            </p>
            <div className="delivery-promise-actions">
              <a className="button delivery-order-button" href="#products">
                <FaShoppingBasket aria-hidden="true" /> Order Now
              </a>
              <a className="button delivery-whatsapp-button" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp aria-hidden="true" /> Order on WhatsApp
              </a>
            </div>
          </div>
          <div className="delivery-promise-features">
            <article className="delivery-promise-card">
              <span className="delivery-promise-icon" aria-hidden="true"><FaGift /></span>
              <div>
                <h3>Free, always</h3>
                <p>No delivery charge and no minimum order value.</p>
              </div>
            </article>
            <article className="delivery-promise-card">
              <span className="delivery-promise-icon" aria-hidden="true"><FaClock /></span>
              <div>
                <h3>24 hours, 7 days</h3>
                <p>Order at 3 AM on a Sunday — someone is on the round.</p>
              </div>
            </article>
            <article className="delivery-promise-card">
              <span className="delivery-promise-icon" aria-hidden="true"><FaTruck /></span>
              <div>
                <h3>Straight to your door</h3>
                <p>Across our verified service areas.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="capability-strip" aria-label="Product categories">
        <div className="container capability-viewport">
          <div className="capability-track">
            <div className="capability-group">
              <span>Groceries &amp; Fresh Produce</span>
              <span>Ready Meals</span>
              <span>Beverages &amp; Snacks</span>
              <span>Household Essentials</span>
            </div>
            <div className="capability-group" aria-hidden="true">
              <span>Groceries &amp; Fresh Produce</span>
              <span>Ready Meals</span>
              <span>Beverages &amp; Snacks</span>
              <span>Household Essentials</span>
            </div>
          </div>
        </div>
      </section>

      <section className="focus-section" aria-label="Featured grocery categories">
        <div className="container focus-grid">
          {featuredAreas.map((area) => (
            <a
              className="focus-card motion-reveal"
              href={`#${area.target}`}
              key={area.id}
            >
              <div className="focus-image">
                <img src={area.image} alt={area.alt} loading="lazy" />
                <span className="focus-number">{area.number}</span>
              </div>
              <div className="focus-card-content">
                <div>
                  <span className="focus-card-eyebrow">{area.eyebrow}</span>
                  <h2>{area.title}</h2>
                  <p>{area.description}</p>
                  <ul className="focus-card-tags" aria-label={`${area.title} categories`}>
                    {area.subcategories.map((subcategory) => <li key={subcategory}>{subcategory}</li>)}
                  </ul>
                </div>
                <span className="focus-arrow" aria-label={area.linkLabel}><FaArrowRight aria-hidden="true" /></span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="about-section section-pad" id="about">
        <div className="container about-grid">
          <div className="section-heading motion-reveal motion-reveal-left">
            <p className="section-eyebrow">About Happy Land Baqala</p>
            <h2>Trusted by Generations</h2>
            <figure className="about-storefront">
              <img
                src={clientPhotos.storefront}
                alt="Happy Land Baqala storefront at night, with its illuminated baqala sign"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
          <div className="about-copy motion-reveal motion-reveal-right">
            <p className="about-lead">
              Happy Land Baqala LLC is a trusted neighborhood convenience store located in the heart of Abu Dhabi, dedicated to serving the community with fresh groceries, daily essentials, snacks, beverages, and household items.
            </p>
            <p>
              Our store is located at <a className="about-address-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">{STORE_ADDRESS}</a>, with a convenient and welcoming shopping experience for residents and visitors alike.
            </p>
            <p>
              Owned by a team of passionate entrepreneurs, Happy Land Baqala LLC is part of a larger network of ventures, including 5 other supermarkets and restaurants across the UAE.
            </p>
            <p>
              Our experience ensures that every product we offer is carefully selected for quality and freshness, while our friendly team is always ready to provide personalized service.
            </p>
            <p>
              At Happy Land Baqala, our mission is to make daily life easier for our customers by providing a reliable, high-quality, and convenient shopping experience.
            </p>
            <p>
              We pride ourselves on being a cornerstone of the community, supporting families and residents with care, trust, and dedication.
            </p>
            <ul className="about-highlights" aria-label="Happy Land highlights">
              <li><FaCheck aria-hidden="true" /> <strong>50+</strong> Years in Service in Abu Dhabi, UAE</li>
              <li><FaCheck aria-hidden="true" /> Fresh groceries &amp; daily essentials</li>
              <li><FaCheck aria-hidden="true" /> Friendly personal service</li>
            </ul>
            <a className="text-link" href="#contact">Speak with our team <FaArrowRight aria-hidden="true" /></a>
          </div>
        </div>
        <div className="container about-visual-grid">
          <figure className="about-image-card motion-reveal motion-reveal-right">
            <img
              src={clientPhotos.beverages}
              alt="Beverage cooler and packaged grocery products at Happy Land Baqala"
              loading="lazy"
            />
            <figcaption>
              <span>Local and international</span>
              <strong>Beverages &amp; Snacks</strong>
              <p>A curated run of local and international products — the familiar names next to the ones worth discovering.</p>
              <ul className="about-image-tags" aria-label="Beverages and snacks">
                <li>Soft drinks &amp; juices</li>
                <li>Hot beverages</li>
                <li>Confectionery</li>
                <li>Savoury snacks</li>
              </ul>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="products-section section-pad" id="products">
        <div className="container">
          <div className="section-heading section-heading-centered motion-reveal motion-reveal-scale">
            <p className="section-eyebrow">Our Products</p>
            <h2>Everyday essentials for your home.</h2>
            <p>Explore the product categories available at Happy Land Baqala.</p>
          </div>
          <div className="service-types-grid product-categories-grid">
            {productCategories.map((category) => (
              <article
                className={`service-type-card product-category-card motion-reveal${category.fullArtwork ? ' product-category-card-full-artwork' : ''}`}
                id={category.id}
                key={category.id}
              >
                <div className={`service-type-image${category.fullArtwork ? ' service-type-image-full-artwork' : ''}`}>
                  <img src={category.image} alt={category.alt} loading="lazy" />
                  {!category.fullArtwork && (
                    <span className="service-type-icon" aria-hidden="true">{category.icon}</span>
                  )}
                </div>
                <div className="service-type-copy">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <ul className="product-category-list" aria-label={`${category.title} subcategories`}>
                    {category.subcategories.map((subcategory) => (
                      <li key={subcategory}><FaCheck aria-hidden="true" /> {subcategory}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <a className="text-link product-whatsapp-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Ask about products on WhatsApp <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="sustainability-section section-pad" aria-labelledby="sustainability-title">
        <div className="container">
          <div className="section-heading section-heading-centered motion-reveal motion-reveal-scale">
            <p className="section-eyebrow">Sustainability &amp; compliance</p>
            <h2 id="sustainability-title">Run properly, or not worth running</h2>
            <p>Food retail carries obligations. We treat them as the floor, not the target.</p>
          </div>
          <div className="sustainability-grid">
            <article className="sustainability-card motion-reveal motion-reveal-left">
              <span className="sustainability-icon" aria-hidden="true"><FaRecycle /></span>
              <h3>Waste Reduction</h3>
              <p>Portion control on ready meals and active recycling initiatives across every store.</p>
            </article>
            <article className="sustainability-card motion-reveal">
              <span className="sustainability-icon" aria-hidden="true"><FaLeaf /></span>
              <h3>Responsible Sourcing</h3>
              <p>A clear preference for reputable suppliers and compliant food-safety practices.</p>
            </article>
            <article className="sustainability-card motion-reveal motion-reveal-right">
              <span className="sustainability-icon" aria-hidden="true"><FaShieldAlt /></span>
              <h3>Regulatory Compliance</h3>
              <p>Full adherence to UAE food safety, labelling, and retail regulations — without exception.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="support-journey section-pad" aria-labelledby="support-journey-title">
        <div className="container">
          <div className="section-heading section-heading-centered motion-reveal motion-reveal-scale">
            <p className="section-eyebrow">A neighborhood store</p>
            <h2 id="support-journey-title">Everyday shopping, with a personal touch.</h2>
            <p>Find daily essentials, carefully selected products, and friendly help from our Abu Dhabi team.</p>
          </div>
          <div className="support-steps">
            {supportStages.map((stage) => (
              <article className="support-step motion-reveal" key={stage.number}>
                <span className="support-step-number">{stage.number}</span>
                <span className="support-step-icon">{stage.icon}</span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="container">
          <div className="section-heading section-heading-centered motion-reveal motion-reveal-scale">
            <p className="section-eyebrow">How We Can Help</p>
            <h2>Helpful ways to shop and get in touch.</h2>
            <p>Visit the store, call our team, or contact Happy Land Baqala through WhatsApp.</p>
          </div>
          <aside className="delivery-highlight motion-reveal" aria-labelledby="delivery-highlight-title">
            <img
              className="delivery-highlight-image"
              src="/assets/happy-land-delivery-new.jpeg"
              alt="Happy Land Grocery delivery service"
              loading="lazy"
            />
            <div className="delivery-highlight-content">
              <div className="delivery-highlight-primary">
                <span className="delivery-highlight-icon" aria-hidden="true"><FaTruck /></span>
                <div className="delivery-highlight-copy">
                  <p className="delivery-highlight-eyebrow">Every order, every hour</p>
                  <h3 id="delivery-highlight-title">24/7 Free Delivery</h3>
                  <p>Free delivery to your door, around the clock — no delivery fee and no minimum basket, whatever the hour.</p>
                </div>
                <span className="delivery-highlight-badge"><FaClock aria-hidden="true" /> 24/7</span>
              </div>
              <div className="delivery-promise-actions delivery-highlight-actions">
                <a className="button delivery-order-button" href="#products">
                  <FaShoppingBasket aria-hidden="true" /> Order Now
                </a>
                <a className="button delivery-whatsapp-button" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp aria-hidden="true" /> Order on WhatsApp
                </a>
              </div>
              <div className="delivery-highlight-features">
                <article className="delivery-promise-card delivery-highlight-feature">
                  <span className="delivery-promise-icon" aria-hidden="true"><FaGift /></span>
                  <div>
                    <h4>Free, always</h4>
                    <p>No delivery charge and no minimum order value.</p>
                  </div>
                </article>
                <article className="delivery-promise-card delivery-highlight-feature">
                  <span className="delivery-promise-icon" aria-hidden="true"><FaClock /></span>
                  <div>
                    <h4>24 hours, 7 days</h4>
                    <p>Order at 3 AM on a Sunday — someone is on the round.</p>
                  </div>
                </article>
                <article className="delivery-promise-card delivery-highlight-feature">
                  <span className="delivery-promise-icon" aria-hidden="true"><FaTruck /></span>
                  <div>
                    <h4>Straight to your door</h4>
                    <p>Across our verified service areas.</p>
                  </div>
                </article>
              </div>
            </div>
          </aside>
          <div className="service-types-grid">
            {serviceTypes.map((service) => (
              <article className="service-type-card motion-reveal" key={service.title}>
                <div className="service-type-image">
                  <img src={service.image} alt={service.alt} loading="lazy" />
                  <span className="service-type-icon" aria-hidden="true">{service.icon}</span>
                </div>
                <div className="service-type-copy">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  {service.contactLinks && (
                    <div className="service-type-contact-links">
                      {service.contactLinks.map((contact) => (
                        <a href={contact.href} key={contact.href}>{contact.label}</a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="equipment-grid">
            <article className="equipment-panel equipment-panel-laundry motion-reveal motion-reveal-left">
              <p className="section-eyebrow">Visit Us</p>
              <h3>Your neighborhood baqala in Abu Dhabi</h3>
              <p className="equipment-intro">Happy Land Baqala welcomes residents and visitors looking for groceries and everyday essentials.</p>
              <ul className="equipment-list">
                <li><FaCheck aria-hidden="true" /> Groceries and pantry staples</li>
                <li><FaCheck aria-hidden="true" /> Fresh produce, dairy, and eggs</li>
                <li><FaCheck aria-hidden="true" /> Ready meals and grab-and-go choices</li>
                <li><FaCheck aria-hidden="true" /> Beverages, snacks, and household items</li>
              </ul>
            </article>
            <article className="equipment-panel equipment-panel-kitchen motion-reveal motion-reveal-right">
              <p className="section-eyebrow">Contact Happy Land</p>
              <h3>Call or WhatsApp our team</h3>
              <p className="equipment-intro">
                Contact us with product questions or send an order request through WhatsApp.
              </p>
              <ul className="kitchen-service-list">
                <li><FaPhoneAlt aria-hidden="true" /> <a href={`tel:${PHONE_TEL}`}>Telephone: {PHONE_DISPLAY}</a></li>
                <li><FaPhoneAlt aria-hidden="true" /> <a href={`tel:${MOBILE_TEL}`}>Mobile: {MOBILE_DISPLAY}</a></li>
                <li><FaWhatsapp aria-hidden="true" /> <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP_DISPLAY}</a></li>
                <li><FaMapMarkerAlt aria-hidden="true" /> <a href={MAP_URL} target="_blank" rel="noopener noreferrer">Open Google Maps directions</a></li>
                <li><FaCheck aria-hidden="true" /> <a className="kitchen-service-address" href={MAP_URL} target="_blank" rel="noopener noreferrer">{STORE_ADDRESS}</a></li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="container">
          <div className="contact-banner motion-reveal">
            <div>
              <p className="section-eyebrow">Get in touch</p>
              <h2>Need help with a product enquiry or order?</h2>
              <p>Contact Happy Land Baqala in Abu Dhabi through WhatsApp.</p>
            </div>
              <a className="button button-light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" /> WhatsApp us
            </a>
          </div>

          <div className="contact-content-grid">
            <div className="contact-map motion-reveal">
              <iframe
                src={MAP_EMBED_URL}
                title="Map showing Happy Land Baqala in Abu Dhabi"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="contact-details">
              <div className="contact-detail contact-detail-phone motion-reveal">
                <span className="contact-icon"><FaPhoneAlt aria-hidden="true" /></span>
                <span className="contact-label">Call</span>
                <span className="contact-phone-line">
                  <span className="contact-label">Telephone:{' '}</span>
                  <a className="contact-number-link" href={`tel:${PHONE_TEL}`} aria-label={`Call Happy Land at ${PHONE_DISPLAY}`}>
                    <strong>{PHONE_DISPLAY}</strong>
                  </a>
                </span>
                <span className="contact-phone-line contact-phone-line-secondary">
                  <span className="contact-label">Mobile:{' '}</span>
                  <a className="contact-number-link" href={`tel:${MOBILE_TEL}`} aria-label={`Call Happy Land mobile at ${MOBILE_DISPLAY}`}>
                    <strong>{MOBILE_DISPLAY}</strong>
                  </a>
                </span>
              </div>
              <div className="contact-detail contact-detail-whatsapp motion-reveal">
                <span className="contact-icon"><FaWhatsapp aria-hidden="true" /></span>
                <span className="contact-label">WhatsApp:{' '}</span>
                <a className="contact-number-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp Happy Land at ${WHATSAPP_DISPLAY}`}>
                  <strong>{WHATSAPP_DISPLAY}</strong>
                </a>
              </div>
              <a className="contact-detail contact-detail-location motion-reveal" href={MAP_URL} target="_blank" rel="noopener noreferrer">
                <span className="contact-icon"><FaMapMarkerAlt aria-hidden="true" /></span>
                <span className="contact-label">Store location</span>
                <strong>{STORE_ADDRESS}</strong>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
