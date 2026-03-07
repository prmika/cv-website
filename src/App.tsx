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
import { Projects } from "./sections/Projects";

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
          {/* Left side - Menu toggle */}
          <div className="nav-left">
            <button className="menu-toggle" onClick={toggleMenu}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Center - Navigation links */}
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

          {/* Right side - Theme toggle */}
          <div className="nav-right">
            <button className="theme-toggle" onClick={toggleTheme}>
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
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
                  <span>maippi34@gmail.com</span>
                </div>
                <div className="contact-item">
                  <Phone size={20} />
                  <span>+358 44 0886646</span>
                </div>
                <div className="contact-item">
                  <MapPin size={20} />
                  <span>Finland, Tampere</span>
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
                <div className="timeline-date">2023/02 - Present</div>
                <div className="timeline-content">
                  <h3>Full Stack Software Developer</h3>
                  <h4>Ramboll Finland Oy</h4>
                  <p>
                    Developing and maintaining Circle By Ramboll which is a platform 
                    for real estate asset management software that minimizes vacant spaces 
                    and maximizes the returns of the real estate portfolio.
                  </p>
                  <br />
                  <p>
                    I have been developing and maintaining both basic web application as well as various integrations.
                    Core stack: C# .NET, Vue.js, MSSQL, GCP.  
                  </p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">2022 Summer</div>
                <div className="timeline-content">
                  <h3>Full Stack Developer Trainee</h3>
                  <h4>Taksi tampere Oy</h4>
                  <p>
                    Developed a small internal tool to help accounting team to handle taxi driver rides and payments.  
                  </p>
                  <br />
                  <p>
                    Core stack: Python, Flask and React.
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
            <h2>Main skills</h2>
            <div className="skills-grid">
              <div className="skill-category">
                <h3>Frontend</h3>
                <div className="skills-list">
                  <span className="skill-tag">React</span>
                  <span className="skill-tag">Vue</span>
                  <span className="skill-tag">TypeScript</span>
                  <span className="skill-tag">JavaScript</span>
                </div>
              </div>
              <div className="skill-category">
                <h3>Backend</h3>
                <div className="skills-list">
                  <span className="skill-tag">C# .NET</span>
                  <span className="skill-tag">EF Core</span>
                  <span className="skill-tag">Python</span>
                  <span className="skill-tag">Node.js</span>
                  <span className="skill-tag">REST APIs</span>
                  <span className="skill-tag">Database Design</span>
                </div>
              </div>
              <div className="skill-category">
                <h3>Tools & Others</h3>
                <div className="skills-list">
                  <span className="skill-tag">GCP</span>
                  <span className="skill-tag">Docker</span>
                  <span className="skill-tag">Kubernetes</span>
                  <span className="skill-tag">Azure DevOps</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Projects />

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
              <a href="mailto:maippi34@gmail.com" className="contact-link">
                <Mail size={24} />
                <span>maippi34@gmail.com</span>
              </a>
              <a href="https://github.com/prmika" className="contact-link">
                <Github size={24} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/kauppinenmiika/"
                className="contact-link"
              >
                <Linkedin size={24} />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Footer */}
      {/* <footer className="footer"> */}
      {/* <div className="container">
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div> */}
      {/* </footer> */}
    </div>
  );
}

export default App;
