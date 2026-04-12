import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero" id="home">
      <div className="hero-cover">
        <div className="hero-cover-img" style={{
          backgroundImage: 'url(https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775997902/TranscodedWallpaper.JPG_gznfkw.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}></div>
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-tag">Visual Editor · Jaipur, Rajasthan</div>
          <h1 className="hero-name">Kunal<span className="line2">Gupta.</span></h1>
          <p className="hero-sub">Cinematic Edits · Brands & Creators</p>
        </div>
        <div className="hero-right">
          <p className="hero-bio">
            I craft edits that feel like films. Four years turning raw footage into narratives that hold attention, build emotion, and drive real results for brands and creators.
          </p>
          <div className="hero-actions">
            <a href="#edits" className="btn-red">View Work</a>
            <a href="#contact" className="btn-ghost">Get in Touch</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;