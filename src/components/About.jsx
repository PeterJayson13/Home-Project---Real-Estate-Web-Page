import React from 'react';
import '../styles/About.css';

const About = () => {
  const agentImagePath = '/About-image.webp'; 

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-image-container">
          <img 
            src={agentImagePath} 
            alt="Marci Metzger - The Ridge Realty Group Agent" 
            className="agent-photo"
          />
        </div>

        <div className="about-content">
          <h2 className="about-subtitle">Meet Your Trusted Partner</h2>
          
          <p className="about-name">
            MARCI METZGER
          </p>
          
          <p className="about-text">
            Marci was a REALTOR, then licensed Broker, in Washington State. Now, she is enjoying the sunshine, and helping clients in Southern Nevada. Having helped buyers and sellers in many markets since 1995, she is a wealth of knowledge.
          </p>
          
          <h3 className="about-quote-title">In Her Words</h3>
          
          <p className="about-text">
            "I love that small-town feeling that our community offers. Spectacular golf courses, parks, pool, and easy access to Las Vegas make Pahrump a great place to call home. Working or retired, fast-paced or looking to relax... there's a place for you here!
          </p>
          
          <p className="about-text">
            I enjoy living in the Mountain Falls community and will strive to find you a home that will suit you just as this community does me."
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
