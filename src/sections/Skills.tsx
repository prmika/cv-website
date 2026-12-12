import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

type Skill = { name?: string; nameKey?: string; level: number };

const skillsMatrixData: { category: string; items: Skill[] }[] = [
  {
    category: "skills.frontend",
    items: [
      { name: "Vue", level: 4 },
      { name: "JavaScript", level: 4 },
      { name: "React", level: 3 },
      { name: "TypeScript", level: 2 },
      { name: "CSS", level: 2 },
    ],
  },
  {
    category: "skills.backend",
    items: [
      { name: "C# .NET", level: 4 },
      { name: "EF Core", level: 3 },
      { name: "Python", level: 2 },
      { name: "Node.js", level: 2 },
      { name: "Java", level: 1 },
    ],
  },
  {
    category: "skills.tools",
    items: [
      { nameKey: "skills.aiTools", level: 4 },
      { name: "GCP", level: 3 },
      { name: "SQL", level: 3 },
      { name: "Azure DevOps", level: 3 },
      { name: "Docker", level: 2 },
      { name: "Kubernetes", level: 2 },
      { name: "C++", level: 1 },
      { name: "Azure cloud", level: 1 },
    ],
  },

];

export const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>{t("skills.title")}</h2>

          <div className="metrics-wrapper" role="region" aria-label={t("skills.title")} tabIndex={0}>
            <div className="skills-matrix">
              {/* Matrix Header */}
              <div className="matrix-header">
                <div className="matrix-col-skill">
                  {t("skills.matrix.skill")}
                </div>
                <div className="matrix-col-level">
                  {t("skills.matrix.fundamental")}
                </div>
                <div className="matrix-col-level">
                  {t("skills.matrix.intermediate")}
                </div>
                <div className="matrix-col-level">
                  {t("skills.matrix.advanced")}
                </div>
                <div className="matrix-col-level">
                  {t("skills.matrix.expert")}
                </div>
                <div className="matrix-col-level">
                  {t("skills.matrix.master")}
                </div>
              </div>

              {/* Matrix Body */}
              {skillsMatrixData.map((category, idx) => (
                <div key={idx} className="matrix-category-group">
                  <div className="matrix-category-title">
                    {t(category.category)}
                  </div>
                  {category.items.map((skill, skillIdx) => (
                    <div key={skillIdx} className="matrix-row">
                      <div className="matrix-col-skill">
                        {skill.nameKey ? t(skill.nameKey) : skill.name}
                      </div>

                      {/* Levels - 1, 2, 3, 4, 5 */}
                      <div className="matrix-col-level">
                        <div
                          className={`matrix-dot ${skill.level >= 1 ? "active" : ""}`}
                        />
                      </div>
                      <div className="matrix-col-level">
                        <div
                          className={`matrix-dot ${skill.level >= 2 ? "active" : ""}`}
                        />
                      </div>
                      <div className="matrix-col-level">
                        <div
                          className={`matrix-dot ${skill.level >= 3 ? "active" : ""}`}
                        />
                      </div>
                      <div className="matrix-col-level">
                        <div
                          className={`matrix-dot ${skill.level >= 4 ? "active" : ""}`}
                        />
                      </div>
                      <div className="matrix-col-level">
                        <div
                          className={`matrix-dot ${skill.level >= 5 ? "active" : ""}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <p>
            {t("skills.description", "This matrix is a self-assessment of my skills in various technologies. The levels are defined as follows: Fundamental - basic understanding and familiarity, Intermediate - can work independently on common tasks, Advanced - deep understanding and can handle complex problems, Expert - recognized authority and can mentor others. This is a subjective assessment and may not reflect all aspects of my abilities. Always open to learning and improving!")}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
