import React from 'react';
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
        <div className="results-marquee">
          {[...Array(2)].map((_, idx) => (
            <React.Fragment key={idx}>
              {images.map((src, i) => (
                <div key={`${idx}-${i}`} className="reel-card">
                  <img
                    src={src}
                    alt={`Reel ${i + 1}`}
                    className="reel-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.classList.add('error');
                    }}
                  />
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;