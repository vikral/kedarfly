import React, { useState } from 'react';

const mantras = [
  ['नमोऽस्तु यमुने सदा', '22%', '16%', '-10deg', 1.15],
  ['श्रीकेदारनाथाय नमः', '76%', '14%', '9deg', 1.2],
  ['गङ्गोत्तरी धाम', '11%', '38%', '-13deg', .85],
  ['श्रीबदरीशं नमाम्यहम्', '87%', '36%', '11deg', .88],
  ['महाभागे भागीरथि', '16%', '64%', '8deg', 1.05],
  ['कलिन्दनन्दिनी', '86%', '66%', '-9deg', 1.05],
  ['श्रीकेदारनाथाय नमः', '27%', '85%', '-6deg', .95],
  ['श्रीबदरीशं नमाम्यहम्', '73%', '88%', '7deg', 1.1],
];

export function WelcomeIntro({ t }) {
  const [visible, setVisible] = useState(() => !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (!visible) return null;

  return <div className="welcome-intro" aria-label={t('Kedarfly welcome')}>
    <div className="welcome-backdrop" aria-hidden="true" onAnimationEnd={() => setVisible(false)}>
      <div className="welcome-mantras" lang="sa">
        {mantras.map(([text, x, y, angle, scale]) => <span key={x} style={{ '--x': x, '--y': y, '--angle': angle, '--scale': scale }}>{text}</span>)}
      </div>
    </div>
    <div className="welcome-bell-travel" aria-hidden="true">
      <span className="welcome-bell-chain" />
      <span className="welcome-bell">
        <svg className="temple-bell" viewBox="0 0 64 72" width="51" height="57">
          <path d="M32 2v10" stroke="#955024" strokeWidth="3" strokeLinecap="round" />
          <g className="temple-bell-swing">
            <circle cx="32" cy="14" r="4" fill="#fdf6ec" stroke="#955024" strokeWidth="2.5" />
            <g className="temple-bell-clapper" fill="#955024"><path d="M30.5 34h3v24h-3z" /><circle cx="32" cy="58" r="4.5" /></g>
            <path d="M13 51c6-5 8-13 8-20 0-8 5-13 11-13s11 5 11 13c0 7 2 15 8 20v3H13z" fill="#ffbd66" stroke="#955024" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M22 29h20M16 49h32" fill="none" stroke="#b65c21" strokeWidth="2" />
            <path d="M27 25c-2 2-3 5-3 8" fill="none" stroke="#fff4d6" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      </span>
    </div>
    <div className="welcome-mark"><p className="welcome-wordmark">Kedarfly</p></div>
    <button className="welcome-skip" type="button" onClick={() => setVisible(false)}>{t('Skip intro')}</button>
  </div>;
}
