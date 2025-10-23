import React from 'react';
import '../styles/Featured.css';

const Featured = () => {
  return (
    <section id="featured" className="featured-section">
      <div className="featured-header">
        <h1 className="featured-title">MAKE IT HAPPEN</h1>
      </div>

      <div className="featured-container">
        
        <div className="feature-card">
          <div className="feature-image-wrapper">
            <img src="/feature 1.webp" alt="Market Analysis" className="feature-image" />
          </div>
          <h3 className="feature-card-title">Top Residential Sales Last 5 Years</h3>
          <p className="feature-card-text">We helped nearly 90 clients in 2021, and closed 28.5 million in sales! Our team works hard everyday to grow and learn, so that we may continue to excel in our market. Our clients deserve our best, & we want to make sure our best is better every year.</p>
        </div>

        <div className="feature-card">
          <div className="feature-image-wrapper">
            <img src="/feature 2.webp" alt="Professional Staging" className="feature-image" />
          </div>
          <h3 className="feature-card-title">Don't Just List it...</h3>
          <p className="feature-card-text">Get it SOLD! We exhaust every avenue to ensure our listings are at the fingertips of every possible buyer, getting you top dollar for your home.</p>
        </div>
        
        <div className="feature-card">
          <div className="feature-image-wrapper">
            <img src="/feature 3.webp" alt="Targeted Marketing" className="feature-image" />
          </div>
          <h3 className="feature-card-title">Guide to Buyers</h3>
          <p className="feature-card-text">Nobody knows the market like we do. Enjoy having a pro at your service. Market analysis, upgrades lists, contractors on speed dial, & more!</p>
        </div>
        
      </div>
    </section>
  );
};

export default Featured;
