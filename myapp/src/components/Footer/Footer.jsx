import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook, FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';


const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <Link to="/" className="logo">
                            <img src={`${process.env.PUBLIC_URL}/assets/carplex-uae.png`} alt="Carplex" className="footer-logo-img" />
                        </Link>
                        <p>Dubai's trusted premium car accessories provider. Transforming rides since 2014 with quality installations and premium products.</p>
                    </div>

                    <div className="footer-top-grid">
                        <div className="footer-col">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/products">Products</Link></li>
                                <li><Link to="/#services">Services</Link></li>
                                <li><Link to="/#about">About Us</Link></li>
                                <li><Link to="/#contact">Contact</Link></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>Services</h4>
                            <ul>
                                <li><Link to="/products">Android Upgrade</Link></li>
                                <li><Link to="/products">360° Camera</Link></li>
                                <li><Link to="/products">Seat Covers</Link></li>
                                <li><Link to="/products">Car Tinting</Link></li>
                                <li><Link to="/products">Interior Design</Link></li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>Contact</h4>
                            <ul>
                                <li><a href="tel:+97142711275"><FaPhoneAlt size={14} /> +971 4 271 1275</a></li>
                                <li><a href="tel:+971502292861"><FaPhoneAlt size={14} /> +971 50 229 2861</a></li>
                                <li><a href="mailto:info@carplexuae.com"><FaEnvelope size={14} /> info@carplexuae.com</a></li>
                                <li><span><FaMapMarkerAlt size={14} /> Ras Al Khor, Dubai</span></li>
                            </ul>
                        </div>
                    </div>


                </div>
                <div className="footer-bottom">
                    <div className="footer-copyright">
                        <p>&copy; {new Date().getFullYear()} Carplex Car Accessories LLC. All rights reserved.</p>
                        <p className="developer-credit">
                            Developed by <a href="https://suhadigitech.com" target="_blank" rel="noopener noreferrer">suhadigitech</a>
                        </p>
                    </div>
                    <div className="social-links">
                        <a href="#!" className="social-link" aria-label="Instagram"><FaInstagram /></a>
                        <a href="#!" className="social-link" aria-label="Facebook"><FaFacebook /></a>
                        <a href="#!" className="social-link" aria-label="WhatsApp"><FaWhatsapp /></a>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
