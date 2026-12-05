import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { destinations, faqs, packages } from '../data';
export function PageHero({ eyebrow, title, intro, image = '/chardham.webp', children }) { return <section className="page-hero"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{intro}</p>{children}</div><img src={image} alt="" /></section>; }
export function SectionHead({ eyebrow, title, text }) { return <div className="section-head"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{text && <p>{text}</p>}</div>; }
export function DestinationGrid({ limit }) { return <div className="destination-grid">{destinations.slice(0, limit).map(item => <article className="destination-card" key={item.slug}><img src={item.image} alt={`${item.name} temple in Uttarakhand`} loading="lazy"/><div><span>{item.district}</span><h3>{item.name}</h3><p>{item.summary}</p><Link to={`/destinations/${item.slug}`}>Explore {item.name}<ArrowUpRight /></Link></div></article>)}</div>; }
export function PackageGrid({ limit }) { return <div className="package-grid">{packages.slice(0, limit).map(item => <article className="package-card" key={item.slug}><img src={item.image} alt="" loading="lazy"/><div><span className="tag">{item.note}</span><h3>{item.name}</h3><strong>{item.duration}</strong><p>{item.route}</p><small>{item.style}</small><Link className="text-link" to={`/packages/${item.slug}`}>View itinerary</Link></div></article>)}</div>; }
export function FAQList({ limit, t = text => text }) { return <div className="faq-list">{faqs.slice(0, limit).map(([q,a]) => <details key={q}><summary>{t(q)}<ChevronDown /></summary><p>{t(a)}</p></details>)}</div>; }
export function Checklist({ items }) { return <ul className="checklist">{items.map(item => <li key={item}><Check />{item}</li>)}</ul>; }
