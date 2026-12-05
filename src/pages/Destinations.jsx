import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { Checklist, DestinationGrid, PageHero, SectionHead } from '../components/UI';
import { destinations } from '../data';

const shrineContent = {
  yamunotri: {
    approach: 'The road journey and the walk from Janki Chatti are separate parts of this stop. Allow time for both the ascent and the return.',
    plan: 'As the first shrine in the traditional circuit, Yamunotri sets the pace. Avoid committing to a tight onward transfer after the visit.',
  },
  gangotri: {
    approach: 'Plan this visit through Uttarkashi and the Bhagirathi valley. The riverside setting and mountain roads make the journey part of the stop.',
    plan: 'Keep the day flexible enough for the return road journey and your chosen overnight stop.',
  },
  kedarnath: {
    approach: 'The walking approach from Gaurikund makes Kedarnath a demanding stop. Decide where to stay before the ascent and after the descent.',
    plan: 'Discuss the walking demands with your group before choosing dates. Build in room to rest and adjust the schedule.',
  },
  badrinath: {
    approach: 'The shrine sits in the Alaknanda valley beneath the Neelkanth peak. Plan the mountain road approach and return as separate legs.',
    plan: 'As the final shrine in the traditional circuit, Badrinath is a natural place to finish the pilgrimage before heading back toward Haridwar.',
  },
};

export function Destinations() {
  return <>
    <SEO title="Char Dham destinations" description="Understand Yamunotri, Gangotri, Kedarnath and Badrinath before planning your route." path="/destinations" />
    <PageHero eyebrow="Four sacred places" title="Explore the four dhams" intro="Follow the traditional pilgrimage order and see what each stop asks of travellers, from the road transfer to the final approach." image="/haridwar.jpg" />
    <section className="content-section">
      <SectionHead eyebrow="Traditional pilgrimage order" title="Yamunotri to Badrinath" text="Select a shrine for its approach, planning notes and place in the circuit." />
      <DestinationGrid />
      <div className="center"><Link className="button primary" to="/packages">Compare routes that visit these shrines</Link></div>
    </section>
  </>;
}

export function DestinationDetail() {
  const { slug } = useParams();
  const index = destinations.findIndex(destination => destination.slug === slug);
  const place = destinations[index];
  if (!place) return <section className="content-section prose">
    <SEO title="Destination not found" description="Browse the four Char Dham shrine guides." path={`/destinations/${slug}`} />
    <h1>Destination not found</h1>
    <p>Choose one of the four shrine guides to continue planning.</p>
    <Link className="button primary" to="/destinations">Browse destinations</Link>
  </section>;

  const { approach, plan } = shrineContent[place.slug];
  const previous = destinations[index - 1];
  const next = destinations[index + 1];
  return <>
    <SEO title={`${place.name} yatra guide`} description={`Plan a visit to ${place.name} in ${place.district}, Uttarakhand.`} path={`/destinations/${place.slug}`} />
    <PageHero eyebrow={`${place.district} · Uttarakhand`} title={place.name} intro={place.summary} image={place.image}>
      <div className="button-row"><Link className="button primary" to="/packages">Compare journeys</Link></div>
    </PageHero>
    <section className="content-section detail-grid">
      <article>
        <SectionHead eyebrow={`Dedicated to ${place.deity}`} title={`Planning your ${place.name} visit`} />
        <p className="lead">{approach}</p>
        <h2>Where it fits in the circuit</h2>
        <p>{plan}</p>
        <div className="button-row" aria-label="Nearby stops in the pilgrimage order">
          {previous && <Link className="button outline" to={`/destinations/${previous.slug}`}>Previous: {previous.name}</Link>}
          {next && <Link className="button outline" to={`/destinations/${next.slug}`}>Next: {next.name}</Link>}
        </div>
      </article>
      <aside className="detail-aside">
        <h2>Before departure</h2>
        <Checklist items={['Check current temple access and opening dates', 'Complete any official registration requirements', 'Review road and weather advisories', 'Keep your ID and itinerary available offline']} />
        <a className="text-link" href="https://uttarakhandtourism.gov.in/experiences/char-dham" target="_blank" rel="noreferrer">Official Char Dham guide</a>
      </aside>
    </section>
  </>;
}
