import { useState } from "react";
import "./App.css";
import { NavBar } from "./components/NavBar";
import { Projects } from "./sections/Projects";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Skills } from "./sections/Skills";
import { Contact } from "./sections/Contact";

import { useTranslation } from "react-i18next";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { t } = useTranslation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className={`app ${isDarkMode ? "dark" : ""}`}>
      <NavBar
        isMenuOpen={isMenuOpen}
        toggleMenu={toggleMenu}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        scrollToSection={scrollToSection}
      />
      <Hero scrollToSection={scrollToSection} />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Contact />
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Miika Kauppinen - {t("footer.rights", "All rights reserved.")}</p>
        </div>
      </footer>
      <Analytics />
      <SpeedInsights />
    </div>
  );
}

export default App;
