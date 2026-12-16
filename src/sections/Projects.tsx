import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectDetailsDialog } from "../components/ProjectDetailsDialog";

interface Project {
  id: string; // Add id to refer in translations
  title: string; // Or default title
  tech: string[];
  github?: string;
  demo?: string;
  hasDetails?: boolean; // content lives under projects.details.<id>
}

const projects: Project[] = [
  {
    id: "taxHelper",
    title: "Tax Helper",
    tech: ["C#", ".NET", "React", "TypeScript"],
    github: "https://github.com/prmika/coinmotion-transaction-helper",
    hasDetails: true,
  },
  {
    id: "projectDiary",
    title: "Project Diary",
    tech: ["React", "TypeScript", "Node.js", "Firebase"],
    github: "https://github.com/prmika/ProjectDiary",
  },
  {
    id: "homeAutomation",
    title: "Home Automation",
    tech: ["Home Assistant", "Docker", "Matter", "MQTT", "Linux", "Tailscale"],
  },
  {
    id: "QuestionsApp",
    title: "Questions App",
    tech: ["React", "Javascript"],
    github: "https://github.com/prmika/QuestionsApp",
  },
  {
    id: "personalWebsite",
    title: "Personal Website",
    tech: ["React", "TypeScript", "i18next"],
    github: "https://github.com/prmika/cv-website",
  },
];

export const Projects = () => {
  const { t } = useTranslation();
  const [openId, setOpenId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const openProject = projects.find((p) => p.id === openId);

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>{t("projects.title")}</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className={`project-card${project.hasDetails ? " project-card--clickable" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={project.hasDetails && !reduceMotion ? { y: -5 } : undefined}
              >
                <h3>
                  {project.hasDetails ? (
                    <button
                      type="button"
                      className="project-card-trigger"
                      aria-haspopup="dialog"
                      aria-label={t("projects.viewDetailsFor", {
                        title: t(`projects.items.${project.id}.title`),
                      })}
                      onClick={() => setOpenId(project.id)}
                    >
                      {t(`projects.items.${project.id}.title`)}
                    </button>
                  ) : (
                    t(`projects.items.${project.id}.title`)
                  )}
                </h3>
                <p>{t(`projects.items.${project.id}.description`)}</p>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <Github size={16} />
                      {t("projects.code")}
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <ExternalLink size={16} />
                      {t("projects.demo")}
                    </a>
                  )}
                </div>
                {project.hasDetails && (
                  <div className="project-card-cta" aria-hidden="true">
                    {t("projects.viewDetails")}
                    <ArrowUpRight size={18} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      {openProject && (
        <ProjectDetailsDialog
          projectId={openProject.id}
          title={t(`projects.items.${openProject.id}.title`)}
          github={openProject.github}
          onClose={() => setOpenId(null)}
        />
      )}
    </section>
  );
};
