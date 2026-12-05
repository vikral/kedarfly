import React, { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';

const journeys = () => import('./pages/Packages');
const destinations = () => import('./pages/Destinations');
const information = () => import('./pages/BusinessPages');

function lazyPage(load, name) {
  return lazy(async () => ({ default: (await load())[name] }));
}

const Packages = lazyPage(journeys, 'Packages');
const PackageDetail = lazyPage(journeys, 'PackageDetail');
const Destinations = lazyPage(destinations, 'Destinations');
const DestinationDetail = lazyPage(destinations, 'DestinationDetail');
const About = lazyPage(information, 'About');
const Contact = lazyPage(information, 'Contact');
const FAQ = lazyPage(information, 'FAQ');
const Guide = lazyPage(information, 'Guide');
const Safety = lazyPage(information, 'Safety');
const Policy = lazyPage(information, 'Policy');

export function App() {
  return <Routes><Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="packages" element={<Packages />} />
    <Route path="packages/:slug" element={<PackageDetail />} />
    <Route path="destinations" element={<Destinations />} />
    <Route path="destinations/:slug" element={<DestinationDetail />} />
    <Route path="guide" element={<Guide />} />
    <Route path="about" element={<About />} />
    <Route path="contact" element={<Contact />} />
    <Route path="faq" element={<FAQ />} />
    <Route path="travel-safely" element={<Safety />} />
    <Route path="privacy" element={<Policy type="privacy" />} />
    <Route path="terms" element={<Policy type="terms" />} />
    <Route path="cancellation-policy" element={<Policy type="cancellation" />} />
    <Route path="disclaimer" element={<Policy type="disclaimer" />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route></Routes>;
}
