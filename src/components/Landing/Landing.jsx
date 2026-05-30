import React from 'react';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-container">
      <section className="landing-hero container">
        <div className="glow-circle animate-pulse"></div>
        <h1 className="landing-title">
          <span className="text-gradient">Turning environmental action</span><br />
          into a tradable digital asset
        </h1>
        <p className="landing-subtitle">
          Tokenize your carbon footprint. Register land and trees to generate verified carbon credits on the blockchain.
        </p>
        
        <div className="hero-actions">
          <button className="btn btn-primary">
            Get Started
          </button>
          <button className="btn btn-outline">
            Learn More
          </button>
        </div>

        <div className="hero-stats">
          <div className="glass-card stat-card animate-float" style={{ animationDelay: '0s' }}>
            <div className="stat-value text-gradient">10M+</div>
            <div className="stat-label">Trees Registered</div>
          </div>
          <div className="glass-card stat-card animate-float" style={{ animationDelay: '1s' }}>
            <div className="stat-value text-gradient">50K+</div>
            <div className="stat-label">Hectares</div>
          </div>
          <div className="glass-card stat-card animate-float" style={{ animationDelay: '2s' }}>
            <div className="stat-value text-gradient">$2M+</div>
            <div className="stat-label">Value Traded</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
