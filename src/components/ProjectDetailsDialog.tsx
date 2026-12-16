import { useEffect, useId, useRef } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, X } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ProjectDetailsDialogProps {
  /** Key under projects.details.* in i18n.ts. */
  projectId: string;
  title: string;
  github?: string;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const IMAGES = [
  { key: "welcome", src: "/projects/tax-helper/welcome.png" },
  { key: "upload", src: "/projects/tax-helper/upload.png" },
];

export const ProjectDetailsDialog = ({
  projectId,
  title,
  github,
  onClose,
}: ProjectDetailsDialogProps) => {
  const { t } = useTranslation();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const downOnBackdrop = useRef(false);
  onCloseRef.current = onClose;

  const base = `projects.details.${projectId}`;
  const list = (key: string) => t(`${base}.${key}`, { returnObjects: true }) as string[];
  const highlights = t(`${base}.highlights`, { returnObjects: true }) as {
    text: string;
    date: string;
  }[];
  const wiki = `${github}/tree/main/docs/wiki`;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel || !panel.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, []);

  const onBackdropMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    downOnBackdrop.current = e.target === e.currentTarget;
  };

  // Close on click (not mousedown) so the browser's own focus handling
  // finishes first and focus can return to the opener.
  const onBackdropClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (downOnBackdrop.current && e.target === e.currentTarget) onClose();
    downOnBackdrop.current = false;
  };

  // Render inside .app so the dark-theme CSS variables apply.
  const host = document.querySelector<HTMLElement>(".app") ?? document.body;

  return createPortal(
    <div
      className="project-dialog-backdrop"
      onMouseDown={onBackdropMouseDown}
      onClick={onBackdropClick}
    >
      <div
        ref={panelRef}
        className="project-dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <div className="project-dialog-header">
          <h2 id={titleId}>{title}</h2>
          <button
            type="button"
            className="project-dialog-close"
            aria-label={t("projects.details.close")}
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="project-dialog-body">
          <p className="project-dialog-summary">{t(`${base}.summary`)}</p>

          <div className="project-dialog-images">
            {IMAGES.map((img) => (
              <img
                key={img.key}
                src={img.src}
                width={1440}
                height={900}
                loading="lazy"
                alt={t(`${base}.images.${img.key}`)}
              />
            ))}
          </div>

          <h3>{t(`${base}.problemTitle`)}</h3>
          <p>{t(`${base}.problem`)}</p>

          <h3>{t(`${base}.featuresTitle`)}</h3>
          <ul>
            {list("features").map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <h3>{t(`${base}.stackTitle`)}</h3>
          <ul className="project-dialog-stack">
            {list("stack").map((s) => (
              <li key={s} className="tech-tag">
                {s}
              </li>
            ))}
          </ul>

          <h3>{t(`${base}.highlightsTitle`)}</h3>
          <ul>
            {highlights.map((h) => (
              <li key={h.text}>
                {h.text} <span className="project-dialog-date">({h.date})</span>
              </li>
            ))}
          </ul>

          <h3>{t(`${base}.statusTitle`)}</h3>
          <p>{t(`${base}.status`)}</p>

          <h3>{t(`${base}.privacyTitle`)}</h3>
          <p>{t(`${base}.privacy`)}</p>

          {github && (
            <div className="project-links">
              <a href={github} target="_blank" rel="noopener noreferrer" className="project-link">
                <ExternalLink size={16} aria-hidden="true" />
                {t(`${base}.repoLink`)}
              </a>
              <a href={wiki} target="_blank" rel="noopener noreferrer" className="project-link">
                <ExternalLink size={16} aria-hidden="true" />
                {t(`${base}.wikiLink`)}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>,
    host,
  );
};
