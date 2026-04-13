import React, { useRef, useEffect } from 'react';
import './Results.css';

const images = [
  'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775997902/IMG_0447_gnblqb.jpg',
  'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775997901/IMG_0445_penkko.jpg',
  'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775997901/IMG_0446_rxs3wr.jpg',
  'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775997901/IMG_0444_mfzt4v.jpg',
  'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775997901/IMG_0443_sz7dm2.jpg',
  'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775997901/IMG_0441_blpsxo.jpg',
  'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775997901/IMG_0442_ocseeu.jpg',
];

const Results = () => {
  const trackRef = useRef(null);
  const animRef = useRef(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const speed = 1;

    const animate = () => {
      if (!pausedRef.current) {
        posRef.current -= speed;
        const half = track.scrollWidth / 3;
        if (Math.abs(posRef.current) >= half) {
          posRef.current = 0;
        }
        track.style.transform = `translateX(${posRef.current}px)`;
      }
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    const container = track.parentElement;
    container.addEventListener('mouseenter', () => pausedRef.current = true);
    container.addEventListener('mouseleave', () => pausedRef.current = false);

    return () => {
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <section id="results">
      <div className="sec-label"><span className="n">02</span> Client Results</div>
      <div className="edits-head reveal" style={{ flexDirection: 'column', alignItems: 'center' }}>
        <h2 className="sec-title">Real<span className="red"> Numbers</span></h2>
        <p style={{ fontSize:'15px', lineHeight:1.8, color:'var(--muted)', marginTop:'20px', maxWidth:'400px', textAlign:'center' }}>
          Not just beautiful edits — work that performs. Here's what happened after we worked together.
        </p>
      </div>
      <div className="results-carousel reveal rd2">
        <div className="results-marquee" ref={trackRef}>
          {[...images, ...images, ...images].map((src, i) => (
            <div key={i} className="reel-card">
              <img
                src={src}
                alt={`Reel ${i + 1}`}
                className="reel-img"
                loading="eager"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;