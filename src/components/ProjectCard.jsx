import { useState } from "react";
import { motion } from "motion/react";
import { FiChevronRight, FiGithub, FiImage } from "react-icons/fi";
import TechBadge from "./TechBadge.jsx";
import { assetUrl, isValidUrl } from "../utils/url.js";

/*
  Reusable card. It only reads the project object, so you never need to edit
  this file to add a project (edit src/data/projects.js instead).
  `reveal` = fade-in when scrolled into view (used on the main page, not in the popup).
*/
export default function ProjectCard({ project, index = 0, reveal = false }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { title, description, image, technologies = [], liveUrl, githubUrl } = project;

  const hasLive = isValidUrl(liveUrl);
  const hasGithub = isValidUrl(githubUrl);
  const showImage = image && !imageFailed;

  const Wrapper = reveal ? motion.div : "div";
  const wrapperProps = reveal
    ? {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "0px 0px -60px 0px" },
        transition: { duration: 0.5, delay: Math.min(index, 2) * 0.08, ease: "easeOut" },
      }
    : {};

  return (
    <Wrapper className="project-card-wrap" {...wrapperProps}>
      <article className="project-card">
        <div className="project-card__media">
          {showImage ? (
            <img
              src={assetUrl(image)}
              alt={`${title} project screenshot`}
              width="1280"
              height="800"
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="project-card__fallback" role="img" aria-label={`${title} screenshot not available`}>
              <FiImage size={28} aria-hidden="true" />
              <span>{title}</span>
            </div>
          )}
        </div>

        <div className="project-card__body">
          <h3 className="project-card__title">{title}</h3>
          {description && <p className="project-card__desc">{description}</p>}
          {technologies.length > 0 && (
            <ul className="tech-list" aria-label="Technologies used">
              {technologies.map((tech) => (
                <TechBadge key={tech} name={tech} />
              ))}
            </ul>
          )}
        </div>

        {(hasLive || hasGithub) && (
          <div className="project-card__footer">
            {hasGithub && (
              <a
                className="project-card__code"
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${title} source code on GitHub (opens in a new tab)`}
              >
                <FiGithub size={16} aria-hidden="true" /> Code
              </a>
            )}
            {hasLive && (
              <a
                className="project-card__open"
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${title} (opens in a new tab)`}
              >
                Open <FiChevronRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </article>
    </Wrapper>
  );
}
