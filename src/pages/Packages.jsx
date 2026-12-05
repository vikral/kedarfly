import React from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { Checklist, PackageGrid, PageHero, SectionHead } from '../components/UI';
import { packages } from '../data';

const itineraryContent = {
  'complete-char-dham': {
    summary: 'A full clockwise circuit for travellers who want to visit all four shrines in one journey.',
    stages: [
      ['Haridwar and Yamunotri', 'Start in Haridwar and allow time for the road transfer and the walking approach to Yamunotri.'],
      ['Uttarkashi and Gangotri', 'Continue through Uttarkashi for a visit to Gangotri in the Bhagirathi valley.'],
      ['Guptkashi and Kedarnath', 'Plan the road approach and walking leg separately. Leave enough time for rest and a possible change of schedule.'],
      ['Badrinath and the return', 'Visit the final shrine before returning towards Haridwar. Keep the last leg flexible.'],
    ],
  },
  'do-dham': {
    summary: 'A shorter circuit focused on Kedarnath and Badrinath, with time for the walking leg to Kedarnath.',
    stages: [
      ['Haridwar to Guptkashi', 'Use the first stage for the road journey and an overnight stop before the Kedarnath approach.'],
      ['Kedarnath', 'Plan the approach from Gaurikund and confirm arrangements for the return walking leg.'],
      ['Badrinath and the return', 'Continue to Badrinath after Kedarnath, then travel back towards Haridwar.'],
    ],
  },
  'kedarnath-express': {
    summary: 'A compact, single-shrine itinerary. It includes long travel days and a demanding walking leg, so check whether the pace suits your group.',
    stages: [
      ['Haridwar to Guptkashi', 'Travel towards the Kedarnath approach and confirm the onward arrangements before setting out.'],
      ['Kedarnath', 'Keep the visit and the descent flexible. Make a backup plan if conditions change.'],
      ['Return to Haridwar', 'Leave time for the descent and road transfer. Avoid tight onward connections.'],
    ],
  },
};

function PlannerSummary() {
  const [query] = useSearchParams();
  const origin = query.get('origin')?.trim().slice(0, 80);
  const departure = query.get('departure');
  const count = query.get('travellers');
  const travellers = /^\d{1,4}$/.test(count ?? '') && Number(count) > 0 ? count : null;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(departure ?? '') ? departure : null;
  if (!origin && !date && !travellers) return null;

  return <div className="notice" aria-label="Your planning details">
    <strong>Your planning details</strong>
    <p>{[origin && `Starting from ${origin}`, date && `Departing ${date}`, travellers && `${travellers} traveller${travellers === '1' ? '' : 's'}`].filter(Boolean).join(' · ')}</p>
    <p>These details are for planning only. They do not confirm availability.</p>
  </div>;
}

export function Packages() {
  return <>
    <SEO title="Char Dham Yatra packages" description="Compare sample Complete Char Dham, Do Dham and Kedarnath pilgrimage itineraries." path="/packages" />
    <PageHero eyebrow="Sample itineraries" title="Compare Char Dham journeys" intro="Choose a route by the shrines you want to visit, how much time you have, and the pace that suits your group." />
    <section className="content-section">
      <SectionHead eyebrow="Three routes from Haridwar" title="Find a journey that fits" text="Start with the full circuit, focus on Kedarnath and Badrinath, or plan a shorter trip to Kedarnath." />
      <PackageGrid />
      <PlannerSummary />
      <div className="notice">
        <strong>Before choosing dates</strong>
        <p>These itineraries are examples. Check current access, road conditions and registration requirements before arranging travel. Prices and availability are not shown here.</p>
        <div className="button-row"><Link className="text-link" to="/guide">Read the planning guide</Link></div>
      </div>
    </section>
  </>;
}

export function PackageDetail() {
  const { slug } = useParams();
  const item = packages.find(pkg => pkg.slug === slug);
  if (!item) return <section className="content-section prose">
    <SEO title="Itinerary not found" description="Browse the available Kedarfly sample itineraries." path={`/packages/${slug}`} />
    <h1>Itinerary not found</h1>
    <p>Choose a route from the journeys currently listed on Kedarfly.</p>
    <Link className="button primary" to="/packages">Browse journeys</Link>
  </section>;

  const { summary, stages } = itineraryContent[item.slug];
  return <>
    <SEO title={`${item.name} itinerary`} description={summary} path={`/packages/${item.slug}`} />
    <PageHero eyebrow={item.note} title={item.name} intro={`${item.duration} · ${item.style}`} image={item.image}>
      <div className="button-row">
        <Link className="button primary" to="/contact">Open the inquiry form</Link>
        <Link className="button outline" to="/packages">Compare journeys</Link>
      </div>
    </PageHero>
    <section className="content-section detail-grid">
      <article>
        <SectionHead eyebrow={item.duration} title="Route at a glance" />
        <p className="lead">{item.route}</p>
        <p>{summary}</p>
        <PlannerSummary />
        <h2>Itinerary stages</h2>
        <ol className="timeline">
          {stages.map(([title, description]) => <li key={title}><strong>{title}</strong><span>{description}</span></li>)}
        </ol>
      </article>
      <aside className="detail-aside">
        <h2>What to arrange</h2>
        <Checklist items={['Road transfers and overnight stops', 'Accommodation and meals that suit your group', 'Support for the walking legs where available']} />
        <h2>What to verify</h2>
        <Checklist items={['Official registration and temple access', 'Current road and weather advisories', 'Final prices and supplier terms']} />
        <Link className="text-link" to="/travel-safely">Read the travel safety guide</Link>
      </aside>
    </section>
  </>;
}
