import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        
        <div className="contact-content glass-panel">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p className="contact-text">
              I'm currently open for new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div className="contact-detail">
                  <span>Email</span>
                  <a href="mailto:kanhaiyasts21@gmail.com">kanhaiyasts21@gmail.com</a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">📱</div>
                <div className="contact-detail">
                  <span>Phone</span>
                  <a href="tel:+917050097196">+91 7050097196</a>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">🔗</div>
                <div className="contact-detail">
                  <span>LinkedIn</span>
                  <a href="https://www.linkedin.com/in/kanhaiya-kumar-463977455/" target="_blank" rel="noreferrer">linkedin.com/in/kanhaiya-kumar-463977455/</a>
                </div>
              </div>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Your Message" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary btn-submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
