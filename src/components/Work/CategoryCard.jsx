import React from 'react';
import { Link } from 'react-router-dom';
import categoryReels from '../../data/categoryReels.json';

const CategoryCard = ({ category }) => {
  const slug = category.name.toLowerCase().replace(/\s+/g, '-');
  const allReels = categoryReels[slug] || [];
  const count = allReels.filter(r => r.url && r.url !== 'https://your-video-link-here.mp4').length;

  return (
    <Link to={`/work/${slug}`} className="cat-card-anchor">
      <div className="cat-card">
        <div className="cat-icon" dangerouslySetInnerHTML={{ __html: `<svg viewBox="0 0 24 24">${category.icon}</svg>` }}></div>
        <div className="cat-name">{category.name}</div>
        <div className="cat-count">{count} Projects</div>
        <div className="cat-arrow">→</div>
      </div>
    </Link>
  );
};

export default CategoryCard;