import React from "react";
import "./styles/About.css";

export default function About() {
  const highlights = [
    {
      icon: "💻",
      title: "Clean Code",
      description:
        "Writing maintainable, scalable, and elegant code that stands the test of time—like a timeless handbag!",
    },
    {
      icon: "🎨",
      title: "Beautiful Design",
      description:
        "Creating visually stunning interfaces that users love to interact with—because life's too short for ugly websites.",
    },
    {
      icon: "⚡",
      title: "Performance",
      description:
        "Building lightning-fast applications that provide exceptional user experiences—swift like stilettos!",
    },
    {
      icon: "☕",
      title: "Passion",
      description:
        "Bringing enthusiasm and creativity to every project, fueled by endless coffee and good vibes.",
    },
  ];

  return (
    <section id="about" className="about-section">
      {/* Header */}
      <div className="about-header">
        <h2>✨ About Me ✨</h2>
        <p>
          I'm a passionate full-stack developer who believes that technology
          should be both powerful and beautiful—just like the perfect pair of
          heels!
        </p>
      </div>

      {/* Content Grid */}
      <div className="about-grid">
        {/* Image */}
        <div className="about-photo">
          <img
            src="https://images.unsplash.com/photo-1634838083208-ce7a36701fe4?ixlib=rb-4.1.0&q=80&w=600"
            alt="Barbie Developer"
          />
          <p className="caption">💖 Coding in style ✨</p>
        </div>

        {/* Text */}
        <div className="about-text">
          <p>
            Welcome to my fabulous world of code and creativity! 💖 I'm a
            full-stack web developer with over 5 years of experience crafting
            digital experiences that are not only functional but also{" "}
            <em className="highlight">absolutely gorgeous</em>.
          </p>
          <p>
            My journey began with a simple "Hello, World!" and has blossomed
            into a passion for creating applications that make a real impact. I
            specialize in React, Node.js, and modern web technologies, but what
            truly sets me apart is my eye for design and attention to glamorous
            details.
          </p>
          <p>
            When I'm not coding, you can find me exploring design trends,
            contributing to open-source, or sipping a perfect latte while
            planning my next creative adventure. Life's too short for boring
            websites! ✨
          </p>

          <div className="tags">
            <span>💡 Problem Solver</span>
            <span>🎨 Creative Genius</span>
            <span>🤝 Team Player</span>
            <span>📚 Lifelong Learner</span>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <div className="about-highlights">
        <h3>What Makes Me Fabulous ✨</h3>
        <div className="highlight-grid">
          {highlights.map((h, index) => (
            <div key={h.title} className="highlight-card">
              <div className="highlight-icon">{h.icon}</div>
              <h4>{h.title}</h4>
              <p>{h.description}</p>
              <span className="highlight-number">{index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
