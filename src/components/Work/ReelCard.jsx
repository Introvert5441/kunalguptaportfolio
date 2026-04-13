import React, { useRef } from 'react';

const ReelCard = ({ reel, index, isMuted, onToggleMute }) => {
  const videoRef = useRef(null);

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    onToggleMute();
  };

  return (
    <div className="reel-card">
      <video
        ref={videoRef}
        src={reel.url}
        className="reel-video"
        autoPlay
        loop
        muted={isMuted}
        playsInline
      />
      <div className="reel-bar"></div>
      <div className="reel-num">{String(index + 1).padStart(2, '0')}</div>
      <div className="reel-overlay">
        <button className="reel-mute-btn" onClick={handleToggle}>
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>
    </div>
  );
};

export default ReelCard;