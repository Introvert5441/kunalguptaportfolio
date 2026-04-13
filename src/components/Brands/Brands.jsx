import React, { useRef, useEffect } from 'react';
import './Brands.css';

const Brands = () => {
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

  const brandLogos = [
    { url: 'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775977087/pjgljztumsszhsvcgkvk_fvde6w.jpg' },
    { url: 'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775977087/371786748_3612487595700705_1040322637693130422_n_z4eg15.jpg' },
    { url: 'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775977087/npjn65sqqnrw4117kp28io_pdbhbq.jpg' },
    { url: 'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775977086/images_qmudmo.png' },
    { url: 'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775977088/PCE_logo.157d54891a9530983a48_lyxzjn.png', wide: true, contain: true },
    { url: 'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775986597/Mohammed-Shami_xknjos.jpg' },
    { url: 'https://res.cloudinary.com/darzl5owx/image/upload/q_auto/f_auto/v1775977086/images_qmudmo.png' },
  ];

  const marqueeLogos = [...brandLogos, ...brandLogos, ...brandLogos];

  return (
    <section id="brands">
      <div className="sec-label"><span className="n">03</span> Brands I've Worked With</div>
      <div className="brands-intro edits-head reveal" style={{ flexDirection: 'column', alignItems: 'center' }}>
        <h2 className="sec-title">Trusted<span className="red"> By</span></h2>
      </div>
      <div className="brands-marquee-container reveal rd2">
        <div className="brands-marquee-track" ref={trackRef}>
          {marqueeLogos.map((logo, i) => (
            <div
              key={i}
              className="brand-logo-card"
              style={logo.wide ? { width: '280px' } : {}}
            >
              <img
                src={logo.url}
                alt={`Brand ${(i % 7) + 1}`}
                loading="eager"
                style={logo.contain ? { objectFit: 'contain', padding: '10px' } : {}}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;