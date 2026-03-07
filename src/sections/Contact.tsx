import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import { useTranslation } from "react-i18next";

export const Contact = () => {
  const { t } = useTranslation();

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>{t("contact.title")}</h2>
          <p className="contact-description">{t("contact.description")}</p>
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
  );
};
