import React, { useEffect, useState } from 'react';
import { REELS, CATEGORIES } from '../../data/constants';
import ReelCard from './ReelCard';
import CategoryCard from './CategoryCard';
import './Work.css';

const WorkSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(r => observer.observe(r));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="edits">
      <div className="sec-label"><span className="n">01</span> Best Edits</div>
      <div className="edits-head reveal">
        <h2 className="sec-title">Selected <span className="red">Reels Work</span></h2>
      </div>

      <div className="reels-scroll-wrap reveal rd1">
        <div className="reels-row">
          {[...REELS, ...REELS].map((reel, index) => (
            <ReelCard
              key={index}
              reel={reel}
              index={index % REELS.length}
              isMuted={activeIndex !== index}
              onToggleMute={() => setActiveIndex(prev => prev === index ? null : index)}
            />
          ))}
        </div>
      </div>

      <div className="categories-wrap reveal rd2">
        <div className="cat-head">
          <h3>All <span className="red">Categories</span></h3>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map((cat, i) => (
            <CategoryCard key={i} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;