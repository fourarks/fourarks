import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import { Pill } from '../components/site/primitives';

const NotFound: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO title="404 — Page Not Found" description="The page you are looking for does not exist or has been moved." noindex />
    <section className="fa-frame fa-glow-hero fa-grain min-h-[78vh] flex items-center justify-center">
      <div className="relative z-[2] text-center px-5 pt-24 pb-16">
        <Pill className="bg-white/70">404 error</Pill>
        <p className="mt-6 font-display text-[clamp(120px,22vw,260px)] leading-[0.85] tracking-[-0.08em] fa-fade">404</p>
        <h1 className="fa-h2 text-dark mt-4">Page not found</h1>
        <p className="mt-4 text-dark/60 max-w-[420px] mx-auto">The page you are looking for does not exist or has been moved.</p>
        <Link to="/" className="mt-8 fa-btn fa-btn-dark"><ArrowLeft size={15} /> Back to home</Link>
      </div>
    </section>
  </div>
);

export default NotFound;
