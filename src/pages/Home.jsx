import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { Headphones, HeartHandshake, MapPinned, ShieldCheck } from 'lucide-react';
import { SEO } from '../components/SEO';
import { FAQList, SectionHead } from '../components/UI';
import { RouteCarousel, RouteTextSlider } from '../YatraRoute';
import { destinations } from '../data';
import poster from '../assets/hero-opening.webp';
import { observePlayback } from '../observePlayback';

function TripPlanner({ t }) {
  const navigate = useNavigate();
  const [journey, setJourney] = useState('complete-char-dham');
  const [origin, setOrigin] = useState('');
  const journeys = [['do-dham', 'Do Dham'], ['complete-char-dham', 'Complete circuit'], ['', 'Custom']];

  function explore(event) {
    event.preventDefault();
    const trip = new FormData(event.currentTarget);
    const journey = trip.get('journey');
    const query = new URLSearchParams(trip);
    query.delete('journey');
    navigate(`/packages${journey ? '/' + journey : ''}?${query}`);
  }

  return (
    <section id="planner" className="search-card home-planner" aria-label={t("Find your yatra")}>
      <div className="booking-tabs">
        <nav aria-label={t("Travel planning")}><a href="#planner" aria-current="location">{t("Yatra")}</a><a href="#how-to-plan">{t("Travel guide")}</a><a href="#shrines">{t("Shrines")}</a></nav>
        <div className="trip-tabs" role="group" aria-label={t("Journey type")}>
          {journeys.map(([value, label]) => <button key={label} type="button" aria-pressed={journey === value} onClick={() => setJourney(value)}>{t(label)}</button>)}
        </div>
      </div>
      <form onSubmit={explore} className="search-grid">
        <label>{t("Starting from")}<input name="origin" placeholder={t("Haridwar")} value={origin} onChange={event => setOrigin(event.target.value)} /></label>
        <label>{t("Journey")}<select name="journey" value={journey} onChange={event => setJourney(event.target.value)}><option value="">{t("All journeys")}</option><option value="complete-char-dham">{t("Complete circuit")}</option><option value="do-dham">{t("Do Dham")}</option><option value="kedarnath-express">{t("Kedarnath")}</option></select></label>
        <label>{t("Departure")}<input type="date" name="departure" /></label>
        <label>{t("Travellers")}<input type="number" name="travellers" min="1" defaultValue="2" /></label>
        <button className="button search-btn" type="submit">{t("Explore trips")}</button>
      </form>
    </section>
  );
}

export function Home() {
  const { t } = useOutletContext();
  const heroVideo = useRef(null);
  useEffect(() => {
    const video = heroVideo.current;
    return observePlayback(video, active => {
      if (active) video.play().catch(() => {});
      else video.pause();
    });
  }, []);
  return <div className="app restored-home"><SEO title={t("pageTitle").replace(/^Kedarfly — /, "")} description={t("pageDescription")} schema={{ '@context':'https://schema.org', '@type':'TravelAgency', name:'Kedarfly', url:'https://kedarfly.example/' }} />
    <section className="hero">
      <video ref={heroVideo} className="hero-video" muted loop playsInline preload="none" poster={poster} aria-hidden="true"><source src="/chardham-hero.mp4" type="video/mp4" /></video>
      <div className="hero-shade" />
      <div className="hero-copy">
        <span className="eyebrow">{t("Book your yatra online")}</span>
        <h1>{t("Explore Char Dham.")}<br /><em>{t("Plan with ease.")}</em></h1>
        <p>{t("Compare sample pilgrimage itineraries and plan your journey through Uttarakhand.")}</p>
        <div className="hero-actions"><a href="#how-to-plan">{t("How it works")}</a><a href="#planner">{t("Start searching")}</a></div>
      </div>
      <TripPlanner t={t} />
    </section>
    <section className="shrine-showcase" id="shrines">
      <SectionHead eyebrow={t("Char Dham Yatra")} title={t("Four sacred shrines, one Himalayan journey")} />
      <div className="shrine-grid">{destinations.map((place) => (
        <article className="shrine-tile" key={place.slug}>
          <img className="shrine-photo" src={place.image} alt="" loading="lazy" />
          <div className="shrine-tile-copy"><span>{t(place.district)}</span><h3>{t(place.name)}</h3><p>{t(place.summary)}</p><Link to={`/destinations/${place.slug}`}>{t("Explore {place}", { place: t(place.name) })}</Link></div>
        </article>
      ))}</div>
    </section>
    <section className="trust-row"><article><ShieldCheck/><div><strong>{t("Clear before you go")}</strong><span>{t("Routes and limitations explained")}</span></div></article><article><MapPinned/><div><strong>{t("Built for the mountains")}</strong><span>{t("Rest and buffer time considered")}</span></div></article><article><Headphones/><div><strong>{t("Human support")}</strong><span>{t("Help from planning to return")}</span></div></article><article><HeartHandshake/><div><strong>{t("Made for every pilgrim")}</strong><span>{t("Family and senior-friendly options")}</span></div></article></section>
    <RouteCarousel t={t} />
    <section className="yatra-block" id="how-to-plan">
      <h2>{t("How to plan your yatra")}</h2>
      <ol className="planning-steps">
        <li><h3>{t("Choose a circuit")}</h3><p>{t("Compare the full Char Dham route with shorter journeys.")}</p></li>
        <li><h3>{t("Add your trip details")}</h3><p>{t("Decide where to start, when to travel and who is coming.")}</p></li>
        <li><h3>{t("Review the itinerary")}</h3><p>{t("Check walking sections, overnight stops and buffer days.")}</p></li>
      </ol>
    </section>
    <section className="story-band"><div><span className="eyebrow">{t("Plan with confidence")}</span><h2>{t("The mountains set the rhythm.")}</h2><p>{t("Good yatra planning leaves room for altitude, walking time, darshan, mountain roads and changing weather. Our guide turns those moving parts into a simple preparation path.")}</p><Link className="button light" to="/guide">{t("Read the yatra guide")}</Link></div><img src="/kedarnath.jpg" alt={t("Kedarnath Temple")} loading="lazy"/></section>
    <section className="story-band home-checklist">
      <img src="/gangotri.jpg" alt={t("Gangotri Temple")} loading="lazy" />
      <div>
        <h2>{t("Before you leave for Char Dham")}</h2>
        <ul>
          <li>{t("Keep your ID and any registration confirmation accessible.")}</li>
          <li>{t("Pack warm layers, rain protection and walking shoes.")}</li>
          <li>{t("Save your itinerary and accommodation details offline.")}</li>
          <li>{t("Check official weather and road updates before each leg.")}</li>
        </ul>
        <Link className="text-link" to="/travel-safely">{t("Read the travel safety guide")}</Link>
      </div>
    </section>
    <section className="yatra-block route-summary">
      <h2>{t("Char Dham by road from Haridwar")}</h2>
      <p>{t("Explore the four shrines in their traditional order, with time for overnight stops and the walking legs to Yamunotri and Kedarnath.")}</p>
      <Link className="text-link" to="/packages">{t("View sample journeys")}</Link>
    </section>
    <section className="yatra-block faq-home">
      <h2>{t("Frequently asked questions about Char Dham")}</h2>
      <p>{t("Find answers about timing, trip length and registration before you plan.")}</p>
      <FAQList limit={4} t={t} />
      <Link className="text-link" to="/faq">{t("View all frequently asked questions")}</Link>
    </section>
    <RouteTextSlider t={t} />
    <section className="closing-cta"><span className="eyebrow">{t("Your next trip")}</span><h2>{t("Ready to plan your Char Dham Yatra?")}</h2><a className="button primary" href="#planner">{t("Start planning")}</a></section>
  </div>;
}
