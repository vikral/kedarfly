import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { observePlayback } from './observePlayback';

const haridwar = {
  id: 'haridwar', name: 'Haridwar', file: 'Har_Ki_Pauri_Ghat.jpg',
  author: 'Rajkumar', license: '4.0',
};

export const routeStops = [
  { ...haridwar, id: 'start', leg: 'Start', detail: 'Gather in Haridwar and travel onward to Barkot.', photo: 'haridwar' },
  { id: 'yamunotri', name: 'Yamunotri', leg: 'First shrine', detail: 'From Barkot, travel to Janki Chatti for the walk to the shrine.', file: 'Yamunotri_temple_and_ashram.jpg', author: 'Atarax42', license: '3.0' },
  { id: 'gangotri', name: 'Gangotri', leg: 'Second shrine', detail: 'Continue via Uttarkashi and the Bhagirathi valley.', file: 'Gangotri_Temple.jpg', author: 'Kaustav Sanyal', license: '4.0' },
  { id: 'kedarnath', name: 'Kedarnath', leg: 'Third shrine', detail: 'Travel via Guptkashi and Sonprayag to the Gaurikund trailhead.', file: 'Kedarnath_Temple_in_Uttrakhand.jpg', author: 'Ayushmanik' },
  { id: 'badrinath', name: 'Badrinath', leg: 'Fourth shrine', detail: 'Continue through Joshimath to Badrinath in the Alaknanda valley.', file: 'Badrinath_shrine.jpg', author: 'AaS', license: '4.0' },
  { ...haridwar, id: 'return', leg: 'Return', detail: 'Descend via the Alaknanda valley and Rishikesh to Haridwar.', photo: 'haridwar' },
];

function CarouselControls({ track, id, t }) {
  function move(direction) {
    const container = track.current;
    const card = container.firstElementChild;
    const gap = parseFloat(getComputedStyle(container).columnGap) || 0;
    const distance = card.getBoundingClientRect().width + gap;
    container.scrollBy({ left: direction * distance, behavior: 'auto' });
  }

  return <div className="carousel-controls">
    <button type="button" aria-label={t("Previous route stop")} aria-controls={id} onClick={() => move(-1)}><ChevronLeft /></button>
    <button type="button" aria-label={t("Next route stop")} aria-controls={id} onClick={() => move(1)}><ChevronRight /></button>
  </div>;
}

export function RouteCarousel({ t }) {
  const track = useRef(null);
  return <section className="yatra-block" id="itinerary" aria-labelledby="itinerary-heading">
    <div className="yatra-block-heading">
      <div>
        <h2 id="itinerary-heading">{t("The complete Char Dham route")}</h2>
        <p>{t("Follow the traditional shrine order on this sample road circuit from Haridwar.")}</p>
      </div>
      <CarouselControls track={track} id="route-photos" t={t} />
    </div>
    <ol className="route-overview" aria-label={t("Complete route at a glance")}>
      {routeStops.map(stop => <li key={stop.id}><a href={`#stop-${stop.id}`}>{t(stop.name)}{stop.id === 'return' && ` ${t("(return)")}`}</a></li>)}
    </ol>
    <ol className="route-photos scroll-track" id="route-photos" ref={track} tabIndex={0} aria-label={t("Route photographs")}>
      {routeStops.map(stop => <li className="route-slide" key={stop.id} id={`stop-${stop.id}`}>
        <img src={`/${stop.photo ?? stop.id}.jpg`} alt={t(stop.name)} loading="lazy" />
        <div className="route-slide-copy">
          <span>{t(stop.leg)}</span>
          <h3>{t(stop.name)}</h3>
          <p>{t(stop.detail)}</p>
        </div>
      </li>)}
    </ol>
    <details className="photo-credits">
      <summary>{t("Photo credits and licenses")}</summary>
      <p>{t("Wikimedia Commons photos by")} {routeStops.slice(0, -1).map((stop, index) => <React.Fragment key={stop.id}>
        {index > 0 && ', '}
        <a href={`https://commons.wikimedia.org/wiki/File:${stop.file}`}>{stop.author} ({t(stop.name)})</a>
        {' · '}{stop.license ? <a href={`https://creativecommons.org/licenses/by-sa/${stop.license}/`}>CC BY-SA {stop.license}</a> : t("Public domain")}
      </React.Fragment>)}. {t("Photos are cropped to fit the cards.")}</p>
    </details>
  </section>;
}

export function RouteTextSlider({ t }) {
  const track = useRef(null);
  const loopStart = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const slider = track.current;
    if (paused) return;
    let frame;
    let lastTime = 0;
    let remainder = 0;

    function advance(time) {
      if (lastTime && !slider.matches(':hover, :focus-within')) {
        const loopWidth = loopStart.current.offsetLeft - slider.firstElementChild.offsetLeft;
        if (loopWidth > slider.clientWidth) {
          const distance = remainder + Math.min(time - lastTime, 40) * 0.045;
          const pixels = Math.floor(distance);
          remainder = distance - pixels;
          slider.scrollLeft = (slider.scrollLeft + pixels) % loopWidth;
        }
      }
      lastTime = time;
      frame = requestAnimationFrame(advance);
    }

    const stopObserving = observePlayback(slider, active => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (active) frame = requestAnimationFrame(advance);
    });
    return () => {
      stopObserving();
      cancelAnimationFrame(frame);
    };
  }, [paused]);

  return <section className="route-text-slider" aria-labelledby="route-text-heading">
    <div className="yatra-block-heading">
      <h2 id="route-text-heading">{t("Jump to a stop on the route")}</h2>
      <div className="carousel-controls">
        <button type="button" aria-label={t(paused ? 'Play route slider' : 'Pause route slider')} aria-controls="route-names" onClick={() => setPaused(value => !value)}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </div>
    </div>
    <ul className="scroll-track route-names" id="route-names" ref={track} tabIndex={0}>
      {routeStops.map(stop => <li key={stop.id}><a href={`#stop-${stop.id}`}>{t(stop.name)}{stop.id === 'return' && ` ${t("(return)")}`}</a></li>)}
      {routeStops.map((stop, index) => <li key={`loop-${stop.id}`} className="route-name-copy" aria-hidden="true" ref={index === 0 ? loopStart : undefined}>
        <span>{t(stop.name)}{stop.id === 'return' && ` ${t("(return)")}`}</span>
      </li>)}
    </ul>
  </section>;
}
