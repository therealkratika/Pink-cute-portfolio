import React from "react";
import "./styles/Project.css";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "GlamourCommerce ✨",
      description:
        "A stunning e-commerce platform that's as beautiful as it is functional! Features a gorgeous product catalog, smooth shopping cart experience, and secure checkout that makes shopping feel like a luxury experience.",
      image:
        "https://images.unsplash.com/photo-1721864428881-dbabb9ea0017?auto=format&fit=crop&w=1080&q=80",
      technologies: [
        "React ⚛️",
        "TypeScript 💎",
        "Node.js 🚀",
        "PostgreSQL 🗄️",
        "Stripe 💳",
      ],
      liveUrl: "https://glamourcommerce.demo",
      githubUrl: "https://github.com/barbiedev/glamourcommerce",
      featured: true,
      color: "pink",
    },
    {
      id: 2,
      title: "PinkDash Analytics 📊",
      description:
        "A fabulous dashboard that makes data visualization absolutely gorgeous! Real-time analytics, beautiful charts, and business insights presented in the most stylish way possible.",
      image:
        "https://images.unsplash.com/photo-1575388902449-6bca946ad549?auto=format&fit=crop&w=1080&q=80",
      technologies: [
        "React 🌟",
        "D3.js 📈",
        "Express.js ⚡",
        "MongoDB 🍃",
        "Socket.io 🔌",
      ],
      liveUrl: "https://pinkdash.demo",
      githubUrl: "https://github.com/barbiedev/pinkdash",
      featured: true,
      color: "fuchsia",
    },
    {
      id: 3,
      title: "StyleSync 🎨",
      description:
        "A collaborative design tool that brings teams together in style! Real-time collaboration, component libraries, and design systems that make creating beautiful interfaces a breeze.",
      image:
        "https://images.unsplash.com/photo-1641567535859-c58187ac4954?auto=format&fit=crop&w=1080&q=80",
      technologies: ["Vue.js 💚", "Firebase 🔥", "WebRTC 📞", "Tailwind CSS 🌊"],
      liveUrl: "https://stylesync.demo",
      githubUrl: "https://github.com/barbiedev/stylesync",
      featured: false,
      color: "purple",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2>⭐ Featured Projects ⭐</h2>
          <p>
            A showcase of my most fabulous work—each project crafted with love,
            attention to detail, and a touch of glamour! ✨
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={project.id} className="project-card">
              {project.featured && <div className="featured-bar"></div>}

              <div
                className={`project-layout ${
                  index % 2 === 1 ? "reverse-layout" : ""
                }`}
              >
                {/* Project Image */}
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  {project.featured && (
                    <div className="featured-badge">👑 Featured</div>
                  )}
                </div>

                {/* Project Content */}
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="tech-list">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-buttons">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn live-btn"
                    >
                      ⚡ Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn code-btn"
                    >
                      💻 View Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="more-projects">
          <p>Want to see more of my fabulous work?</p>
          <p>Check out my GitHub for more projects 💖</p>
          <a
            href="https://github.com/barbiedev"
            target="_blank"
            rel="noopener noreferrer"
            className="btn github-btn"
          >
            🌸 Explore My GitHub ✨
          </a>
        </div>
      </div>
    </section>
  );
}
