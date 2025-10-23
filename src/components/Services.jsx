import React from 'react';
import '../styles/Services.css';

const servicesData = [
  {
    title: 'Real Estate Done Right',
    description: "Nervous about your property adventure? Don’t be. Whether you're getting ready to buy or sell your residence, looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible!",
    imageSrc: '/Services1.webp',
    imageAlt: 'Agent shaking hands with a client',
  },
  {
    title: 'Commercial & Residential',
    description: "Large or small, condo or mansion, we can find it and get at the price that's right. Fixer-uppers? Luxury? We can help with all of it! We live, work, and play in this community. Happy to help you find where to put you hard-earned dollars.",
    imageSrc: '/Services2.webp',
    imageAlt: 'House exterior with a for sale sign',
  },
  {
    title: 'Rely on Expertise',
    description: 'If you have questions about affordability, credit, and loan options, trust us to connect you with the right people to get the answers you need in a timely fashion. We make sure you feel confident and educated every step of the way.',
    imageSrc: '/Services3.webp',
    imageAlt: 'Graph showing financial growth',
  },
];

const ServicesSection = () => (
  <div className="services-wrapper">
    <h2 className="main-services-heading">Our Comprehensive Services</h2>
    <div className="services-container">
      {servicesData.map((service, index) => (
        <div 
          key={index} 
          className={`service-row ${index % 2 !== 0 ? 'image-right' : ''}`}
        >
          <div className="service-image-container">
            <img src={service.imageSrc} alt={service.imageAlt} className="service-image" />
          </div>
          
          <div className="service-content">
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default ServicesSection;