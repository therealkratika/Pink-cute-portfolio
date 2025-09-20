import React, { useState } from "react";
import "./styles/Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", subject: "", message: "" });
    alert("Message sent successfully ✨");
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email Me",
      value: "hello@barbiedev.com",
      link: "mailto:hello@barbiedev.com",
      description: "For all fabulous inquiries ✨",
    },
    {
      icon: "📞",
      title: "Call Me",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567",
      description: "Let's chat about your project 📞",
    },
    {
      icon: "📍",
      title: "Meet Me",
      value: "New York, NY",
      link: "#",
      description: "The city that never sleeps 🌆",
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2>💖 Let’s Create Something Fabulous Together 💖</h2>
          <p>
            Have a project in mind? I'd absolutely love to hear about it! Let's
            discuss how we can bring your wildest visions to life with style and
            glamour. ✨
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h3>👑 Get In Touch</h3>
            <p>
              I’m always excited to work on new projects and collaborate with
              amazing people. Drop me a message and let’s make something{" "}
              <span className="highlight">extraordinary</span> together! 💖
            </p>

            {contactInfo.map((info) => (
              <div key={info.title} className="info-card">
                <div className="info-icon">{info.icon}</div>
                <div>
                  <div className="info-title">{info.title}</div>
                  <a href={info.link} className="info-value">
                    {info.value}
                  </a>
                  <p className="info-desc">{info.description}</p>
                </div>
              </div>
            ))}

            <div className="fun-card">
              <h4>☕ Fun Fact</h4>
              <p>
                I believe every project is an opportunity to create something{" "}
                <span className="highlight">beautiful</span>. Whether it’s a
                simple landing page or a complex app, I pour my heart and soul
                into every pixel! ✨
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <h3>💌 Send Me a Fabulous Message ✨</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Fabulous Name *</label>
                  <input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="What should I call you? ✨"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.gorgeous@email.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">What’s This About? *</label>
                <input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Your fabulous project idea 💖"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Tell Me Everything! *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me all the fabulous details ✨"
                ></textarea>
              </div>

              <button type="submit" className="btn-submit">
                🚀 Send My Fabulous Message 💖
              </button>
            </form>

            <p className="response-note">
              ✨ I’ll get back to you within 24 hours with lots of excitement!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
