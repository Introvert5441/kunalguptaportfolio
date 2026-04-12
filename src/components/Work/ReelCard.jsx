import React, { useRef, useState } from 'react';

const ReelCard = ({ reel, index }) => {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setMuted(prev => {
      videoRef.current.muted = !prev;
      return !prev;
    });
  };

  return (
    <div className="reel-card">
      <video
        ref={videoRef}
        src={reel.url}
        className="reel-video"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="reel-bar"></div>
      <div className="reel-num">{String(index + 1).padStart(2, '0')}</div>
      <div className="reel-overlay">
        <div className="reel-title">{reel.title}</div>
        <div className="reel-meta">{reel.meta}</div>
        <button className="reel-mute-btn" onClick={toggleMute}>
          {muted ? '🔇' : '🔊'}
        </button>
      </div>
    </div>
  );
};

export default ReelCard;