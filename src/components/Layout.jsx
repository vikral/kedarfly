import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, UserRound, X } from 'lucide-react';
import en from '../locales/en.json';
import hi from '../locales/hi.json';
import { LanguageMenu } from './LanguageMenu';
import { WelcomeIntro } from './WelcomeIntro';

const mainPages = [['/packages', 'Journeys'], ['/destinations', 'Destinations'], ['/guide', 'Yatra guide']];
const menuGroups = [
  ['Company', [['/about', 'About us'], ['/contact', 'Contact Us']]],
  ['Information', [['/faq', 'FAQs'], ['/travel-safely', 'Travel safely']]],
  ['Policies', [['/terms', 'Terms & Conditions'], ['/privacy', 'Privacy Policy'], ['/cancellation-policy', 'Refund Guide'], ['/disclaimer', 'Disclaimer']]],
];

export function Layout() {
  const [language, setLanguage] = useState(() => {
    try { return localStorage.getItem('kedarfly-language') === 'hi' ? 'hi' : 'en'; }
    catch { return 'en'; }
  });
  const t = (key, values = {}) => ((language === 'hi' ? hi : en)[key] ?? key)
    .replace(/\{(\w+)\}/g, (token, name) => values[name] ?? token);
  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem('kedarfly-language', language); } catch { /* Storage is optional. */ }
  }, [language]);
  const [open, setOpen] = useState(false);
  const menuPanel = useRef(null);
  const menuButton = useRef(null);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [showIntro] = useState(() => isHome);
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }); }, [location.pathname]);
  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (event.type === 'keydown') {
        if (event.key !== 'Escape') return;
        setOpen(false);
        menuButton.current?.focus();
      } else if (!menuPanel.current?.contains(event.target) && !menuButton.current?.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', dismiss);
    };
  }, [open]);
  return <div className="site-shell">
    {showIntro && <WelcomeIntro t={t} />}
    <a className="skip-link" href="#main-content">{t("Skip to content")}</a>
    <header className="topbar">
      <div className="reference-header">
        <Link className="header-home" to="/" aria-label={t("Kedarfly home")}><img src="/kedarfly.svg" alt="" /></Link>
        <nav className="header-products" aria-label={t("Primary navigation")}>
          {mainPages.map(([to, label]) => <NavLink key={to} to={to}>{t(label)}</NavLink>)}
        </nav>
        <div className="header-controls">
          <LanguageMenu language={language} setLanguage={setLanguage} t={t} />
          <Link className="header-signin" to="/contact"><UserRound size={19} aria-hidden="true" /><span>{t("Plan my yatra")}</span></Link>
          <button ref={menuButton} className="header-menu-button" type="button" aria-expanded={open} aria-controls="secondary-menu" aria-label={t("Toggle menu")} onClick={() => setOpen(value => !value)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
        <nav ref={menuPanel} id="secondary-menu" className="header-menu-panel" aria-label={t("More pages")} hidden={!open}>
          {menuGroups.map(([group, pages]) => <div className="header-menu-group" key={group}>
            <p>{t(group)}</p>
            {pages.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)}>{t(label)}</NavLink>)}
          </div>)}
        </nav>
      </div>
    </header>
    <main id="main-content" className={isHome ? undefined : 'inner-page'}>
      <React.Suspense fallback={<div role="status" style={{ minHeight: '60vh', padding: '5vw' }}>{language === 'hi' ? 'लोड हो रहा है…' : 'Loading…'}</div>}>
        <Outlet context={{ t, language }} />
      </React.Suspense>
    </main>
    <footer className="reference-footer">
      <div className="footer-container">
        <div className="footer-content">
          <p>{t("Book your trip online,")}<br />{t("wherever you are headed.")}</p>
          {isHome ? <nav aria-label={t("Footer")}>
            <div><h2>{t("Information")}</h2><Link to="/terms">{t("Terms & Conditions")}</Link><Link to="/privacy">{t("Privacy Policy")}</Link><Link to="/cancellation-policy">{t("Refund Guide")}</Link><Link to="/faq">{t("FAQs")}</Link></div>
            <div><h2>{t("Company")}</h2><Link to="/contact">{t("Contact Us")}</Link></div>
          </nav> : <nav aria-label={t("Footer")}>
            <div><h2>{t("Explore")}</h2><Link to="/packages">{t("Journeys")}</Link><Link to="/destinations">{t("Destinations")}</Link><Link to="/guide">{t("Yatra guide")}</Link><Link to="/travel-safely">{t("Travel safely")}</Link><Link to="/faq">{t("FAQs")}</Link></div>
            <div><h2>{t("Information")}</h2><Link to="/about">{t("About us")}</Link><Link to="/contact">{t("Contact")}</Link><Link to="/terms">{t("Terms & Conditions")}</Link><Link to="/privacy">{t("Privacy Policy")}</Link><Link to="/cancellation-policy">{t("Refund Guide")}</Link><Link to="/disclaimer">{t("Disclaimer")}</Link></div>
          </nav>}
        </div>
        <div className="footer-wordmark" aria-hidden="true">{t("Kedarfly")}</div>
        <div className="footer-meta"><small>{t("© Kedarfly. All rights reserved.")}</small>{isHome ? <div className="footer-badges"><img src="/ssl.png" alt={t("SSL certificate")} /><img src="/visa.png" alt={t("Visa")} /><img src="/mastercard.png" alt={t("Mastercard")} /></div> : <small>{t("Illustrative journeys through Uttarakhand")}</small>}</div>
      </div>
    </footer>
    <Link className="footer-support" to="/contact" aria-label={t("Contact Kedarfly")}><MessageCircle /></Link>
  </div>;
}
