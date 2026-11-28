import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SEO from '../../components/SEO';
import PageHero from '../../components/site/PageHero';
import ContactBlock from '../../components/site/ContactBlock';
import { Reveal } from '../../components/site/primitives';
import { industries } from '../../data/industries';
import { getProduct } from '../../data/products';

const IndustriesHub: React.FC = () => (
  <div className="overflow-x-hidden">
    <SEO title="Software by Industry" description="AI software for Indian businesses by industry: real estate, coaching, car and bike rentals, restaurants and retail, clinics, and hotels and venues. 4ARKS, Bhopal." />
    <PageHero
      pill="Industries"
      title="Software for"
      fade="Your Kind of Business."
      lead="Pick your industry to see the app, custom software and growth services that fit it."
      actions={<Link to="/demo" className="fa-btn fa-btn-dark">Book a free demo <ArrowRight size={15} /></Link>}
    />
    <section className="fa-section !pt-16">
      <div className="fa-container grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {industries.map((ind, i) => (
          <Reveal key={ind.key} delay={(i % 3) * 0.05}>
            <Link to={ind.route} className="fa-card p-7 h-full flex flex-col group">
              <span className="fa-icon-tile group-hover:!bg-accent transition-colors"><ind.icon size={18} /></span>
              <h2 className="mt-6 font-display text-[22px] tracking-[-0.03em] text-dark">{ind.name}</h2>
              <p className="mt-2 text-[13.5px] fa-muted">{ind.sub}</p>
              <p className="mt-4 text-[12px] text-dark/50">{ind.app ? `App: ${getProduct(ind.app).name}` : 'Custom software + growth'}</p>
              <span className="mt-auto pt-6 text-[13px] text-dark/60 group-hover:text-accent flex items-center gap-1.5">Explore <ArrowUpRight size={13} /></span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
    <ContactBlock />
  </div>
);

export default IndustriesHub;
