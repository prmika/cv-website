import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { track } from "@vercel/analytics";

interface HeroProps {
  scrollToSection: (sectionId: string) => void;
}

export const Hero = ({ scrollToSection }: HeroProps) => {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>Miika</h1>
        <h2>{t("hero.title")}</h2>
        <p>{t("hero.description")}</p>
        <div className="hero-buttons">
          <button
            className="btn primary"
            onClick={() => {
              track("get_in_touch_clicked");
              scrollToSection("contact");
            }}
          >
            {t("hero.getInTouch")}
          </button>
          <button
            className="btn secondary"
            onClick={() => {
              track("view_projects_clicked");
              scrollToSection("projects");
            }}
          >
            {t("hero.viewProjects")}
          </button>
        </div>
      </motion.div>
    </section>
  );
};
