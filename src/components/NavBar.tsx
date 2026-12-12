import { useEffect } from "react";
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

  useEffect(() => {
    document.documentElement.lang = i18n.language.startsWith("fi") ? "fi" : "en";
  }, [i18n.language]);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === "fi" ? "en" : "fi");
  };

  return (
    <nav className="nav" aria-label={t("nav.label")}>
      <div className="nav-container">
        {/* Left side - Menu toggle */}
        <div className="nav-left">
          <button
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label={t("nav.menu")}
            aria-expanded={isMenuOpen}
            aria-controls="nav-links"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Center - Navigation links */}
        <div id="nav-links" className={`nav-links ${isMenuOpen ? "open" : ""}`}>
          <a href="#about" onClick={() => scrollToSection("about")}>
            {t("nav.about")}
          </a>
          <a href="#experience" onClick={() => scrollToSection("experience")}>
            {t("nav.experience")}
          </a>
          <a href="#projects" onClick={() => scrollToSection("projects")}>
            {t("nav.projects")}
          </a>
          <a href="#skills" onClick={() => scrollToSection("skills")}>
            {t("nav.skills")}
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
            aria-label={`${t("nav.language")}: ${i18n.language === "fi" ? "EN" : "FI"}`}
          >
            {i18n.language === "fi" ? "EN" : "FI"}
          </button>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={t("nav.theme")}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </nav>
  );
};
