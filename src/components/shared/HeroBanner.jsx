import React from 'react';

const HeroBanner = ({ title, subtitle, ctaText }) => {
  return (
    <section className="hero-banner">
      <div className="container">
        <h1 className="fade-in">{title}</h1>
        <p className="fade-in" style={{ animationDelay: '0.2s' }}>{subtitle}</p>
        {ctaText && (
          <button className="btn btn-primary fade-in" style={{ animationDelay: '0.4s' }}>
            {ctaText}
          </button>
        )}
      </div>
    </section>
  );
};

export default HeroBanner;