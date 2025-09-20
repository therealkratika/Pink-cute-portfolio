import { useState, useEffect } from "react";
import logo from '../assets/logo.jpg';
import "./styles/Hero.css";

export default function Hero() {
  const [sparkles, setSparkles] = useState([]);
  const [glitterParticles, setGlitterParticles] = useState([]);

  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 4,
        size: Math.random() * 4 + 2,
      }));
      setSparkles(newSparkles);
    };

    const generateGlitter = () => {
      const newGlitter = Array.from({ length: 15 }, (_, i) => ({
        id: i + 100,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 5,
      }));
      setGlitterParticles(newGlitter);
    };

    generateSparkles();
    generateGlitter();

    const sparkleInterval = setInterval(generateSparkles, 6000);
    const glitterInterval = setInterval(generateGlitter, 8000);

    return () => {
      clearInterval(sparkleInterval);
      clearInterval(glitterInterval);
    };
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-bg" />

      <div className="sparkle-container">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="sparkle"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              width: `${sparkle.size}px`,
              height: `${sparkle.size}px`,
              animationDelay: `${sparkle.delay}s`,
            }}
          />
        ))}

        {glitterParticles.map((particle) => (
          <div
            key={particle.id}
            className="glitter"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="hero-content">
        {/* Profile Picture */}
        <div className="profile-wrapper">
          <img
            src={logo}
            alt="Web Developer"
            className="profile-pic"
          />
          <span className="crown"></span>
        </div>

        {/* Title */}
        <p className="intro">✨ Hi Peoples, I'm ✨</p>
        <h1 className="title">Web Developer</h1>
        <p className="subtitle">
          Full-Stack Web Developer &amp; UI/UX Designer
        </p>

        {/* Tagline */}
        <div className="tagline">
          ❤️ Making the web fabulous ❤️
        </div>

        {/* Description */}
        <p className="description">
          I create <em>beautiful</em>, <em>functional</em>, and{" "}
          <em>user-friendly</em> web applications with a touch of glamour. ✨
        </p>

        {/* CTA Buttons */}
        <div className="cta-buttons">
          <button onClick={() => scrollToSection("projects")} className="btn primary">
            ✨ View My Fabulous Work
          </button>
          <button onClick={() => scrollToSection("contact")} className="btn secondary">
            📩 Let’s Chat
          </button>
        </div>

        {/* Social Links */}
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">🐙 GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">💼 LinkedIn</a>
          <a href="mailto:hello@barbiedev.com">📩 Email</a>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <button onClick={() => scrollToSection("about")}>
            Discover More ⬇️
          </button>
        </div>
      </div>
    </section>
  );
}
