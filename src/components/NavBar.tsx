import { Menu, X, Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";

interface NavBarProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  scrollToSection: (sectionId: string) => void;
}

export const NavBar = ({
  isMenuOpen,
  toggleMenu,
  isDarkMode,
  toggleTheme,
  scrollToSection,
}: NavBarProps) => {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "fi" ? "en" : "fi");
  };

  return (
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
            {t("nav.about")}
          </a>
          <a href="#experience" onClick={() => scrollToSection("experience")}>
            {t("nav.experience")}
          </a>
          <a href="#skills" onClick={() => scrollToSection("skills")}>
            {t("nav.skills")}
          </a>
          <a href="#projects" onClick={() => scrollToSection("projects")}>
            {t("nav.projects")}
          </a>
          <a href="#contact" onClick={() => scrollToSection("contact")}>
            {t("nav.contact")}
          </a>
        </div>

        {/* Right side - Theme toggle */}
        <div className="nav-right">
          <button
            className="lang-toggle"
            onClick={toggleLanguage}
          >
            {i18n.language === "fi" ? "EN" : "FI"}
          </button>
          <button className="theme-toggle" onClick={toggleTheme}>
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};
