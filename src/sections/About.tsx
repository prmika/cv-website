import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

export const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>{t("about.title")}</h2>
          <div className="about-content">
            <div className="about-text">
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
            </div>
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={20} />
                <span>maippi34@gmail.com</span>
              </div>
              <div className="contact-item">
                <Phone size={20} />
                <span>+358440886646</span>
              </div>
              <div className="contact-item">
                <MapPin size={20} />
                <span>{t("about.location")}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
