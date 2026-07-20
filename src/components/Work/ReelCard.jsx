import React, { useRef, useState } from 'react';

const ReelCard = ({ reel, index, isMuted, onToggleMute }) => {
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    onToggleMute();
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      const p = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const handleSeek = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current && videoRef.current.duration) {
      const rect = e.currentTarget.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const newTime = (clickX / width) * videoRef.current.duration;
      videoRef.current.currentTime = newTime;
      setProgress((clickX / width) * 100);
    }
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
        onTimeUpdate={handleTimeUpdate}
      />
      <div className="reel-bar"></div>
      <div className="reel-num">{String(index + 1).padStart(2, '0')}</div>
      <div className="reel-overlay">
        <button className="reel-mute-btn" onClick={handleToggle}>
          {isMuted ? '🔇' : '🔊'}
        </button>
        <div className="reel-progress-wrap" onClick={handleSeek}>
          <div className="reel-progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default ReelCard;