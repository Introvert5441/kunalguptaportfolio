import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  const slug = category.name.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <Link to={`/work/${slug}`} className="cat-card-anchor">
      <div className="cat-card">
        <div className="cat-icon" dangerouslySetInnerHTML={{ __html: `<svg viewBox="0 0 24 24">${category.icon}</svg>` }}></div>
        <div className="cat-name">{category.name}</div>
        <div className="cat-count">{category.count}</div>
        <div className="cat-arrow">→</div>
      </div>
    </Link>
  );
};

export default CategoryCard;
