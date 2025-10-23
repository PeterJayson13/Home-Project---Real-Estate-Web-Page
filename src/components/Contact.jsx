import React from 'react';
import '../styles/Contact.css';

const ContactSection = () => (
  <div id="contact" className="contact-wrapper">

    <div className="contact-details">
      <h2 className="details-title">Call or Visit Us!</h2>
      <p className="details-name">Marci Metzger - THE RIDGE REALTY GROUP</p>
      <p className="details-address">3190 HW-160, Suite F, Pahrump, Nevada 89048, United States</p>
      <p className="details-phone">(206) 919-6886</p>

      <div className="office-hours-container">
        <h4 className="hours-heading">Office Hours</h4>
        <div className="hours-grid">
          <div className="day">Mon</div><div className="time">08:00 am – 07:00 pm</div>
          <div className="day">Tue</div><div className="time">08:00 am – 07:00 pm</div>
          <div className="day">Wed</div><div className="time">08:00 am – 07:00 pm</div>
          <div className="day">Thu</div><div className="time">08:00 am – 07:00 pm</div>
          <div className="day">Fri</div><div className="time">08:00 am – 07:00 pm</div>
          <div className="day">Sat</div><div className="time">08:00 am – 07:00 pm</div>
          <div className="day">Sun</div><div className="time">08:00 am – 07:00 pm</div>
          <div className="day summary">Open daily</div><div className="time summary">8:00 am - 7:00 pm</div>
        </div>
      </div>
      
      <p className="details-note">
        Appointments outside office hours available upon request. Just call!
      </p>
    </div>

    <div className="contact-container">
      
      <div className="contact-map">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d805.0534503165057!2d-115.95798186546541!3d36.185681834889785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c6398d9f594cf9%3A0x5923f8e083ebe028!2s3034-3108%20Pahrump%20Vly%20Hwy%2C%20Pahrump%2C%20NV%2089048%2C%20USA!5e0!3m2!1sen!2sph!4v1761231043468!5m2!1sen!2sph" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Maps Location"
        ></iframe>
      </div>
      
      <div className="contact-form-column">
        <h2 className="form-title">Send Message</h2>
        <form className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Enter your name" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Enter your email" required />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Enter your message" required />
          </div>
          
          <button type="submit" className="send-button">Send</button>
        </form>
      </div>
    </div>
  </div>
);

export default ContactSection;