import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { Checklist, FAQList, PageHero, SectionHead } from '../components/UI';

const tourismGuide = 'https://uttarakhandtourism.gov.in/experiences/char-dham';
const registrationPortal = 'https://registrationandtouristcare.uk.gov.in/';

const guideSteps = [
  ['Choose a route', 'The traditional order is Yamunotri, Gangotri, Kedarnath and Badrinath. Compare the complete route with a shorter journey if you have less time.'],
  ['Leave room for delays', 'Allow time for transfers, walking legs and rest. Keep buffer days where weather or road conditions could affect your plans.'],
  ['Check registration', 'Use the official Tourist Care Uttarakhand portal to check current pilgrim and vehicle registration requirements. Keep your confirmations available offline.'],
  ['Pack for mountain travel', 'Bring walking shoes, layers, rain protection, your ID, and a way to keep your phone charged.'],
];

export function Guide() {
  return <>
    <SEO title="Char Dham planning guide" description="Plan the shrine order, walking stages and registration for a Char Dham journey." path="/guide" />
    <PageHero eyebrow="Yatra guide" title="How to plan Char Dham" intro="Choose your circuit, prepare for the walking legs, and check official requirements before you travel." image="/gangotri.jpg" />
    <section className="content-section prose">
      <h2>Make a plan before choosing dates</h2>
      <p className="lead">A comfortable full circuit from Haridwar often needs about 10–12 days. The sample itineraries show how the road transfers and shrine visits fit together.</p>
      <div className="guide-grid">
        {guideSteps.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
      </div>
      <h2>Check official information</h2>
      <p>Access, road conditions, shrine dates and registration requirements can change. Use the official sources below for current details.</p>
      <div className="source-box">
        <a href={tourismGuide} target="_blank" rel="noreferrer">Uttarakhand Tourism: Char Dham guide</a>
        <a href={registrationPortal} target="_blank" rel="noreferrer">Tourist Care Uttarakhand: registration</a>
      </div>
      <div className="button-row">
        <Link className="button primary" to="/packages">Compare sample journeys</Link>
        <Link className="button outline" to="/travel-safely">Read the safety checklist</Link>
      </div>
    </section>
  </>;
}

export function About() {
  return <>
    <SEO title="About Kedarfly" description="Explore how Kedarfly presents Char Dham routes and pilgrimage planning information." path="/about" />
    <PageHero eyebrow="About Kedarfly" title="A starting point for your pilgrimage" intro="Kedarfly brings the Char Dham route, shrine guides and practical preparation into one place." image="/haridwar.jpg" />
    <section className="content-section">
      <SectionHead eyebrow="Planning tools" title="What you can do here" />
      <div className="values-grid">
        <article><h3>Compare routes</h3><p>See the difference between the full circuit, Do Dham and a shorter Kedarnath itinerary.</p><Link className="text-link" to="/packages">Browse journeys</Link></article>
        <article><h3>Know the stops</h3><p>See how the four shrines fit together and what to expect from their approaches.</p><Link className="text-link" to="/destinations">Explore the shrines</Link></article>
        <article><h3>Prepare before departure</h3><p>Organise your travel days, essential documents and overnight stops.</p><Link className="text-link" to="/guide">Read the planning guide</Link></article>
        <article><h3>Travel with care</h3><p>Allow time for rest, follow local guidance and respect mountain communities and sacred places.</p><Link className="text-link" to="/travel-safely">Read the safety guide</Link></article>
      </div>
      <div className="notice">
        <strong>About the sample journeys</strong>
        <p>The routes are planning examples. Kedarfly does not confirm availability or accept payments through this site.</p>
      </div>
    </section>
  </>;
}

export function Contact() {
  const [sent, setSent] = useState(false);
  function submitInquiry(event) {
    event.preventDefault();
    setSent(true);
  }

  return <>
    <SEO title="Contact Kedarfly" description="Try the Kedarfly itinerary inquiry form." path="/contact" />
    <PageHero eyebrow="Trip inquiry" title="Tell us about your yatra" intro="Use this demo form to see what information would help prepare an itinerary. It does not send your details." image="/kedarnath.jpg" />
    <section className="content-section contact-grid">
      <div>
        <SectionHead eyebrow="Before you start" title="What to have in mind" />
        <Checklist items={['Preferred travel dates or month', 'Starting city and group size', 'Shrines you wish to visit', 'Any preferences about travel pace or accommodation']} />
        <Link className="text-link" to="/packages">Compare sample itineraries first</Link>
      </div>
      {sent ? <div className="form-success" role="status">
        <h2>Demo inquiry complete</h2>
        <p>No message was sent. You can try the form again or return to the sample journeys.</p>
        <div className="button-row">
          <button className="button dark" type="button" onClick={() => setSent(false)}>Start another inquiry</button>
          <Link className="button outline" to="/packages">Browse journeys</Link>
        </div>
      </div> : <form className="contact-form" onSubmit={submitInquiry}>
        <h2>Trip details</h2>
        <p>Use example details. Name and contact are required for this demonstration.</p>
        <label>Full name<input name="name" autoComplete="name" required /></label>
        <label>Phone or email<input name="contact" required /></label>
        <div className="field-row">
          <label>Starting city<input name="city" /></label>
          <label>Group size<input name="group" type="number" min="1" /></label>
        </div>
        <label>Preferred dates<input name="dates" placeholder="For example: May 2027" /></label>
        <label>What would make this journey work well for you?<textarea name="message" rows={4} /></label>
        <button className="button primary" type="submit">Submit demo inquiry</button>
        <small>No data is sent or saved by this form.</small>
      </form>}
    </section>
  </>;
}

export function FAQ() {
  return <>
    <SEO title="Char Dham frequently asked questions" description="Answers about route order, trip length, registration, weather and travel options." path="/faq" />
    <PageHero eyebrow="Yatra FAQs" title="Common questions about Char Dham" intro="Find answers before choosing a route, then check date-sensitive requirements with official Uttarakhand sources." image="/badrinath.jpg" />
    <section className="content-section narrow">
      <h2>Before you plan</h2>
      <FAQList />
      <div className="button-row">
        <Link className="button primary" to="/guide">Read the yatra guide</Link>
        <Link className="button outline" to="/contact">Open the inquiry form</Link>
      </div>
    </section>
  </>;
}

export function Safety() {
  return <>
    <SEO title="Travel safely and responsibly" description="Preparation, advisories and respectful travel for a Char Dham pilgrimage." path="/travel-safely" />
    <PageHero eyebrow="Travel safety" title="Prepare for mountain conditions" intro="Use these checklists to plan the road and walking sections, then verify current conditions before you go." image="/yamunotri.jpg" />
    <section className="content-section prose">
      <h2>Before departure</h2>
      <Checklist items={['Ask a qualified clinician about your fitness for a high-altitude trip if you have health concerns', 'Review the distance and difficulty of each walking leg', 'Save your itinerary, confirmations and emergency contacts offline', 'Check official road, weather and access updates']} />
      <h2>On the route</h2>
      <p>Follow local officials if weather, roads or temple access change. Leave room in your schedule for delays and avoid tight onward travel commitments.</p>
      <h2>Respect the places you visit</h2>
      <p>Follow temple customs, carry your waste to a proper disposal point and use refillable bottles where safe refill options are available.</p>
      <div className="button-row"><Link className="button outline" to="/guide">Check the planning guide and official sources</Link></div>
    </section>
  </>;
}

const policies = {
  privacy: {
    title: 'Privacy policy',
    description: 'How the current Kedarfly demonstration handles language preferences and form entries.',
    sections: [
      ['Language preference', 'The site saves your selected language in local browser storage so it can remember your choice when you return. You can clear it in your browser settings.'],
      ['Planner and inquiry form', 'The planner passes details such as starting city, dates and group size in the page URL. Avoid typing sensitive information into planner fields. Demo inquiry entries are neither sent nor saved by the form.'],
      ['Links and resources', 'External websites, including official tourism portals, have their own privacy practices.'],
    ],
  },
  terms: {
    title: 'Terms and conditions',
    description: 'Terms for using Kedarfly’s sample itineraries and planning tools.',
    sections: [
      ['Use of the planner', 'Kedarfly presents example journeys and preparation information. Selecting a route or submitting the demo inquiry does not make a booking.'],
      ['Pricing and services', 'The site does not accept payments or guarantee rates, accommodation, transport or availability. Verify services and terms with your chosen provider.'],
      ['Current requirements', 'Check official travel requirements, opening dates and access conditions before finalising plans.'],
    ],
  },
  cancellation: {
    title: 'Cancellation and refunds',
    path: '/cancellation-policy',
    description: 'What to check about changes and refunds when arranging a Char Dham journey.',
    sections: [
      ['Demo inquiries', 'There is no payment or confirmed reservation to cancel when you use the Kedarfly demo form.'],
      ['Bookings made elsewhere', 'For confirmed travel services, ask the provider about cancellation deadlines, weather disruptions and any non-refundable charges before paying. Contact that provider about an existing reservation.'],
    ],
  },
  disclaimer: {
    title: 'Website disclaimer',
    description: 'What Kedarfly’s planning information can and cannot confirm.',
    sections: [
      ['Planning examples', 'Itineraries are illustrative. They do not confirm conditions, travel times or services for a specific date.'],
      ['Verify official requirements', 'Kedarfly is not a government portal. Use the official Uttarakhand sources for registration, advisories and current access information.'],
      ['Individual travel decisions', 'Use qualified professional advice for individual health concerns and confirm your arrangements directly with any service providers.'],
    ],
  },
};

export function Policy({ type }) {
  const { title, description, path = `/${type}`, sections } = policies[type];
  return <section className="content-section prose">
    <SEO title={title} description={description} path={path} />
    <span className="eyebrow">Kedarfly site information</span>
    <h1>{title}</h1>
    <p className="lead">{description}</p>
    {sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
    <div className="button-row"><Link className="button outline" to="/">Return to the homepage</Link></div>
  </section>;
}
