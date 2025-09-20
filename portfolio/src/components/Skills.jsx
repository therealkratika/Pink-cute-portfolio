import React from "react";
import "./styles/Skills.css";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Glamour",
      skills: [
        "React ✨", "TypeScript 💎", "Next.js 🌟", "Vue.js 💖", "HTML5 👑", "CSS3 🎨", 
        "Tailwind CSS 💅", "SASS 🌸", "JavaScript ES6+ ⚡", "Responsive Design 📱"
      ],
    },
    {
      title: "Backend Magic",
      skills: [
        "Node.js 🚀", "Express.js ⚡", "Python 🐍", "Django 🎯", "PostgreSQL 🗄️", "MongoDB 🍃",
        "REST APIs 🔗", "GraphQL 📊", "Redis ⚡", "Docker 🐳"
      ],
    },
    {
      title: "Design & Beauty Tools",
      skills: [
        "Figma 🎨", "Adobe XD ✨", "Sketch 📐", "Photoshop 🖼️", "UI/UX Design 💖",
        "Git 🌿", "GitHub 🐙", "VSCode 💻", "Webpack 📦", "Vite ⚡"
      ],
    },
    {
      title: "Cloud & DevOps Sparkle",
      skills: [
        "AWS ☁️", "Vercel 🚀", "Netlify 🌐", "Firebase 🔥", "Supabase ⚡",
        "CI/CD 🔄", "GitHub Actions 🤖", "Linux 🐧", "Nginx 🌊", "DNS Management 🌍"
      ],
    },
  ];

  const achievements = [
    { label: "Years of Fab Experience", value: "5+" },
    { label: "Gorgeous Projects", value: "50+" },
    { label: "Happy Clients", value: "30+" },
    { label: "Tech Mastered", value: "25+" }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        {/* Section Header */}
        <div className="skills-header">
          <h2> Skills & Expertise </h2>
          <p>
            A fabulous collection of modern technologies and frameworks to bring your wildest ideas to life with style!
          </p>
        </div>

        {/* Achievements */}
        <div className="achievements">
          {achievements.map((achievement) => (
            <div key={achievement.label} className="achievement-card">
              <div className="achievement-value">{achievement.value}</div>
              <div className="achievement-label">{achievement.label}</div>
            </div>
          ))}
        </div>

        {/* Skills Categories */}
        <div className="categories">
          {skillCategories.map((category) => (
            <div key={category.title} className="category-card">
              <h3>{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="fun-quote">
           Always learning, always growing, always fabulous!
        </div>
      </div>
    </section>
  );
}
