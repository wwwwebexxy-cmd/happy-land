import { useEffect, useState } from 'react';
import { FaArrowUp, FaWhatsapp } from 'react-icons/fa';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage/HomePage';
import { WHATSAPP_URL } from './data/siteInfo';
import './App.css';

function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let pageReady = document.readyState === 'complete';
    let minimumDurationElapsed = false;
    let fadeStarted = false;
    let fadeTimer;

    const beginFadeOutWhenReady = () => {
      if (!pageReady || !minimumDurationElapsed || fadeStarted) return;

      fadeStarted = true;
      setFading(true);
      fadeTimer = window.setTimeout(() => setVisible(false), 300);
    };

    const handlePageLoad = () => {
      pageReady = true;
      beginFadeOutWhenReady();
    };

    const minimumDurationTimer = window.setTimeout(() => {
      minimumDurationElapsed = true;
      beginFadeOutWhenReady();
    }, 2000);

    if (!pageReady) window.addEventListener('load', handlePageLoad, { once: true });

    return () => {
      window.clearTimeout(minimumDurationTimer);
      window.clearTimeout(fadeTimer);
      window.removeEventListener('load', handlePageLoad);
    };
  }, []);

  if (!visible) return null;

  const loadingImagePath = '/assets/happy-land-loading-scooter.png';

  return (
    <div className={`site-loader${fading ? ' is-fading' : ''}`} role="status" aria-label="Loading Happy Land Baqala">
      <div className="site-loader-content">
        <img className="site-loader-logo" src="/assets/happy-land-grocery-logo-new.png" alt="Happy Land Baqala" />
        <div className="site-loader-rider">
          <span className="site-loader-trails" aria-hidden="true" />
          <img
            className="site-loader-scooter"
            src={loadingImagePath}
            alt="Happy Land scooter delivery rider"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="site-loader-progress" role="progressbar" aria-label="Loading progress">
          <span className="site-loader-progress-fill" />
        </div>
        <p className="site-loader-label">Loading...</p>
      </div>
    </div>
  );
}

function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 360);

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="floating-actions">
      <a
        className="floating-action floating-action-whatsapp"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Happy Land Baqala on WhatsApp"
        title="WhatsApp Happy Land"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
      {showBackToTop && (
        <button
          className="floating-action floating-action-top"
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <FaArrowUp aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <HomePage />
      </main>
      <Footer />
      <FloatingActions />
      <LoadingScreen />
    </>
  );
}

export default App;
