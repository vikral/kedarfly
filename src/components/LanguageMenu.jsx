import React, { useEffect, useRef } from 'react';
import { ChevronDown, Globe } from 'lucide-react';

const languages = [['en', 'English'], ['hi', 'हिन्दी']];

export function LanguageMenu({ language, setLanguage, t }) {
  const details = useRef(null);
  function close(restoreFocus = false) {
    details.current.open = false;
    if (restoreFocus) details.current.querySelector('summary').focus();
  }
  useEffect(() => {
    function outside(event) {
      if (details.current && !details.current.contains(event.target)) details.current.open = false;
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);

  return <details className="header-language-menu" ref={details} onKeyDown={event => {
    if (event.key === 'Escape' && details.current.open) close(true);
  }}>
    <summary className="header-locale" aria-label={t('Choose language')}>
      <Globe size={20} aria-hidden="true" />
      <span lang={language}>{language === 'hi' ? 'हिन्दी' : 'English'}</span>
      <ChevronDown className="header-language-chevron" size={14} aria-hidden="true" />
      <span className="header-currency" aria-hidden="true">INR</span>
    </summary>
    <div className="header-language-panel">
      {languages.map(([code, label]) => <button key={code} type="button" lang={code} aria-pressed={code === language} onClick={() => {
        setLanguage(code);
        close(true);
      }}>{label}{code === language && <span aria-hidden="true">✓</span>}</button>)}
    </div>
  </details>;
}
