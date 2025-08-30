import { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Moon,
  Sun,
} from "lucide-react";
import "./App.css";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className={`app ${isDarkMode ? "dark" : ""}`}>
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <motion.div
            className="logo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            Miika
          </motion.div>

          <div className="nav-menu">
            <button className="theme-toggle" onClick={toggleTheme}>
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className="menu-toggle" onClick={toggleMenu}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          <div className={`nav-links ${isMenuOpen ? "open" : ""}`}>
            <a href="#about" onClick={() => scrollToSection("about")}>
              About
            </a>
            <a href="#experience" onClick={() => scrollToSection("experience")}>
              Experience
            </a>
            <a href="#skills" onClick={() => scrollToSection("skills")}>
              Skills
            </a>
            <a href="#projects" onClick={() => scrollToSection("projects")}>
              Projects
            </a>
            <a href="#contact" onClick={() => scrollToSection("contact")}>
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Miika</h1>
          <h2>Software Developer</h2>
          <p>
            Passionate about creating innovative solutions and beautiful user
            experiences
          </p>
          <div className="hero-buttons">
            <button
              className="btn primary"
              onClick={() => scrollToSection("contact")}
            >
              Get In Touch
            </button>
            <button
              className="btn secondary"
              onClick={() => scrollToSection("projects")}
            >
              View Projects
            </button>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>About Me</h2>
            <div className="about-content">
              <div className="about-text">
                <p>
                  I'm a passionate software developer with expertise in modern
                  web technologies. I love creating efficient, scalable
                  solutions and have experience working with React, TypeScript,
                  Python, and various other technologies.
                </p>
                <p>
                  When I'm not coding, I enjoy exploring new technologies,
                  contributing to open source projects, and continuously
                  learning to stay up-to-date with the latest industry trends.
                </p>
              </div>
              <div className="contact-info">
                <div className="contact-item">
                  <Mail size={20} />
                  <span>miika@example.com</span>
                </div>
                <div className="contact-item">
                  <Phone size={20} />
                  <span>+358 XX XXX XXXX</span>
                </div>
                <div className="contact-item">
                  <MapPin size={20} />
                  <span>Finland</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section bg-secondary">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Experience</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-date">2023 - Present</div>
                <div className="timeline-content">
                  <h3>Senior Software Developer</h3>
                  <h4>Tech Company</h4>
                  <p>
                    Led development of web applications using React, TypeScript,
                    and modern frameworks. Collaborated with cross-functional
                    teams to deliver high-quality solutions.
                  </p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">2021 - 2023</div>
                <div className="timeline-content">
                  <h3>Full Stack Developer</h3>
                  <h4>Software Agency</h4>
                  <p>
                    Developed and maintained web applications using various
                    technologies including React, Node.js, and Python. Worked
                    closely with clients to understand requirements and deliver
                    solutions.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Skills</h2>
            <div className="skills-grid">
              <div className="skill-category">
                <h3>Frontend</h3>
                <div className="skills-list">
                  <span className="skill-tag">React</span>
                  <span className="skill-tag">TypeScript</span>
                  <span className="skill-tag">JavaScript</span>
                  <span className="skill-tag">HTML/CSS</span>
                  <span className="skill-tag">Vite</span>
                </div>
              </div>
              <div className="skill-category">
                <h3>Backend</h3>
                <div className="skills-list">
                  <span className="skill-tag">Python</span>
                  <span className="skill-tag">Node.js</span>
                  <span className="skill-tag">REST APIs</span>
                  <span className="skill-tag">Database Design</span>
                </div>
              </div>
              <div className="skill-category">
                <h3>Tools & Others</h3>
                <div className="skills-list">
                  <span className="skill-tag">Git</span>
                  <span className="skill-tag">VS Code</span>
                  <span className="skill-tag">Docker</span>
                  <span className="skill-tag">Agile</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section bg-secondary">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Projects</h2>
            <div className="projects-grid">
              <div className="project-card">
                <h3>Project Diary</h3>
                <p>
                  A React-based project management application with TypeScript
                  and Firebase integration.
                </p>
                <div className="project-tech">
                  <span>React</span>
                  <span>TypeScript</span>
                  <span>Firebase</span>
                </div>
                <div className="project-links">
                  <a href="#" className="project-link">
                    <Github size={16} />
                    Code
                  </a>
                  <a href="#" className="project-link">
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>

              <div className="project-card">
                <h3>Math Blocks Game</h3>
                <p>
                  An interactive math puzzle game built with React Native and
                  TypeScript.
                </p>
                <div className="project-tech">
                  <span>React Native</span>
                  <span>TypeScript</span>
                  <span>Game Logic</span>
                </div>
                <div className="project-links">
                  <a href="#" className="project-link">
                    <Github size={16} />
                    Code
                  </a>
                  <a href="#" className="project-link">
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>

              <div className="project-card">
                <h3>Tax Helper Tool</h3>
                <p>
                  Python application for processing financial transactions and
                  tax calculations.
                </p>
                <div className="project-tech">
                  <span>Python</span>
                  <span>Data Processing</span>
                  <span>Excel Integration</span>
                </div>
                <div className="project-links">
                  <a href="#" className="project-link">
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2>Get In Touch</h2>
            <p className="contact-description">
              I'm always open to discussing new opportunities and interesting
              projects.
            </p>
            <div className="contact-links">
              <a href="mailto:miika@example.com" className="contact-link">
                <Mail size={24} />
                <span>miika@example.com</span>
              </a>
              <a href="https://github.com/miika" className="contact-link">
                <Github size={24} />
                <span>GitHub</span>
              </a>
              <a href="https://linkedin.com/in/miika" className="contact-link">
                <Linkedin size={24} />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Miika. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
