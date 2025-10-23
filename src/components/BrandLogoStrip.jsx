import React from 'react';
import '../styles/BrandLogoStrip.css';

const BrandLogoStrip = () => {
  const logos = [
    { name: 'Brand A', src: '/Search-icon1.webp' },
    { name: 'Brand B', src: '/Search-icon2.webp' },
    { name: 'Brand C', src: '/Search-icon3.webp' },
    { name: 'Brand D', src: '/Search-icon4.webp' },
  ];

  return (
    <div className="logo-strip-container">
      <div className="logo-strip">
        {logos.map((logo) => (
          <div key={logo.name} className="logo-item">
            <img src={logo.src} alt={`${logo.name} Logo`} className="brand-logo" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrandLogoStrip;