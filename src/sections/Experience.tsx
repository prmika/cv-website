import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export const Experience = () => {
  const { t } = useTranslation();

  return (
    <section id="experience" className="section bg-secondary">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>{t("experience.title")}</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">
                2023/02 - {t("experience.present")}
              </div>
              <div className="timeline-content">
                <h3>{t("experience.jobs.ramboll.title")}</h3>
                <h4>{t("experience.jobs.ramboll.company")}</h4>
                <p>{t("experience.jobs.ramboll.p1")}</p>
                <br />
                <p>{t("experience.jobs.ramboll.p2")}</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2022 {t("experience.summer")}</div>
              <div className="timeline-content">
                <h3>{t("experience.jobs.taksi.title")}</h3>
                <h4>{t("experience.jobs.taksi.company")}</h4>
                <p>{t("experience.jobs.taksi.p1")}</p>
                <br />
                <p>{t("experience.jobs.taksi.p2")}</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2020 - 2024</div>
              <div className="timeline-content">
                <h3>{t("experience.jobs.school.title")}</h3>
                <h4>{t("experience.jobs.school.company")}</h4>
                <p>{t("experience.jobs.school.p1")}</p>
                <a href="https://urn.fi/URN:NBN:fi:amk-2024053018828" target="_blank" rel="noopener noreferrer">
                    {t("experience.jobs.school.thesis")}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
