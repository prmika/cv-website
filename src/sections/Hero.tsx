import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

interface HeroProps {
  scrollToSection: (sectionId: string) => void;
}

export const Hero = ({ }: HeroProps) => {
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
      </motion.div>
    </section>
  );
};
