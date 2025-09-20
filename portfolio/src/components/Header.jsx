import { useState } from "react";
import "./styles/Header.css";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div
          className="logo"
          onClick={() => scrollToSection("home")}
        >
          <span role="img" aria-label="crown" className="icon">
            
          </span>
          <span className="logo-text">krea.tivespark</span>
        </div>

        {/* Desktop Nav */}
        <nav className="nav-desktop">
          <button onClick={() => scrollToSection("home")}>Home </button>
          <button onClick={() => scrollToSection("about")}>About</button>
          <button onClick={() => scrollToSection("skills")}>Skills </button>
          <button onClick={() => scrollToSection("projects")}>Projects </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="chat-btn"
          >
             Let’s Chat
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <nav className="nav-mobile">
          <button onClick={() => scrollToSection("home")}> Home</button>
          <button onClick={() => scrollToSection("about")}> About</button>
          <button onClick={() => scrollToSection("skills")}> Skills</button>
          <button onClick={() => scrollToSection("projects")}> Projects</button>
          <button
            onClick={() => scrollToSection("contact")}
            className="chat-btn"
          >
             Let’s Chat
          </button>
        </nav>
      )}
    </header>
  );
}
