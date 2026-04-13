import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Cursor from '../../components/Cursor/Cursor';
import categoryReels from '../../data/categoryReels.json';
import './CategoryPage.css';

const CategoryPage = () => {
  const { slug } = useParams();
  const [mutedIndex, setMutedIndex] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const formatTitle = (slug) => {
    return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const isVideo = (url) => {
    return url.match(/\.(mp4|webm|ogg|mov)(\?|$)/i);
  };

  const title = formatTitle(slug || '');
  const allReels = categoryReels[slug] || [];
  const reels = allReels.filter(r => r.url && r.url !== 'https://your-video-link-here.mp4');

  const toggleMute = (index) => {
    setMutedIndex(prev => prev === index ? null : index);
  };

  return (
    <div className="category-page">
      <Cursor />
      <Navbar />
      <Link to="/" className="back-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to Home
      </Link>

      <div className="category-header">
        <h1 className="category-title">{title}</h1>
        <p className="category-subtitle">{reels.length} Projects</p>
      </div>

      {reels.length === 0 ? (
        <div className="empty-state">
          <p>No projects yet — coming soon.</p>
        </div>
      ) : (
        <div className="work-grid">
          {reels.map((reel, i) => (
            <div key={i} className="work-card-placeholder">
              {isVideo(reel.url) ? (
                <>
                  <video
                    src={reel.url}
                    autoPlay
                    loop
                    muted={mutedIndex !== i}
                    playsInline
                    className="work-card-video"
                  />
                  <button
                    className="work-mute-btn"
                    onClick={() => toggleMute(i)}
                  >
                    {mutedIndex === i ? '🔊' : '🔇'}
                  </button>
                </>
              ) : (
                <img
                  src={reel.url}
                  alt={`Project ${i + 1}`}
                  className="work-card-video"
                  loading="lazy"
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;