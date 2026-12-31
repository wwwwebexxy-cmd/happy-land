import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import {
  BUSINESS_NAME,
  BRAND_NAME,
  MAP_URL,
  MOBILE_DISPLAY,
  MOBILE_TEL,
  PHONE_DISPLAY,
  PHONE_TEL,
  STORE_ADDRESS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../../data/siteInfo';
import './Footer.css';

const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand">
        <a className="footer-logo" href="#home" aria-label={`${BRAND_NAME} home`}>
          <span className="footer-logo-art" aria-hidden="true">
            <img src="/assets/happy-land-grocery-logo-new.png" alt="" />
          </span>
        </a>
        <p>Your neighborhood baqala for groceries, daily essentials, snacks, beverages, and household needs in Abu Dhabi.</p>
      </div>

      <nav className="footer-nav" aria-label="Footer navigation">
        <p className="footer-heading">Explore</p>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#products">Products</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="footer-contact">
        <p className="footer-heading">Contact</p>
        <a href={`tel:${PHONE_TEL}`}><FaPhoneAlt aria-hidden="true" /> Tel: {PHONE_DISPLAY}</a>
        <a href={`tel:${MOBILE_TEL}`}><FaPhoneAlt aria-hidden="true" /> Mob: {MOBILE_DISPLAY}</a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          <FaWhatsapp aria-hidden="true" /> {WHATSAPP_DISPLAY}
        </a>
        <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
          <FaMapMarkerAlt aria-hidden="true" /> <span className="footer-contact-address">{STORE_ADDRESS}</span>
        </a>
      </div>
    </div>

    <div className="container footer-bottom">
      <p>© {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
      <a href="#home">Back to top ↑</a>
    </div>
  </footer>
);

export default Footer;
