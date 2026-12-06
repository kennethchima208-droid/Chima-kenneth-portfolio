import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FiChevronRight } from "react-icons/fi";
import ProjectCard from "./ProjectCard.jsx";
import AllProjectsModal from "./AllProjectsModal.jsx";
import { projects } from "../data/projects.js";

const LATEST_COUNT = 3;

// Newest first. Projects without a valid date go to the end.
const timeOf = (project) => {
  const time = new Date(project.date).getTime();
  return Number.isNaN(time) ? 0 : time;
};
const sortedProjects = projects
  .filter((project) => project && project.title)
  .slice()
  .sort((a, b) => timeOf(b) - timeOf(a));

const latestProjects = sortedProjects.slice(0, LATEST_COUNT);

export default function ProjectsSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="projects" className="section section--bordered" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="section__title">
          Things I have built
        </h2>

        {latestProjects.length > 0 ? (
          <div className="projects-grid">
            {latestProjects.map((project, index) => (
              <ProjectCard key={project.id || project.title} project={project} index={index} reveal />
            ))}
          </div>
        ) : (
          <div className="empty-state empty-state--section">
            <p className="empty-state__title">Projects are on the way</p>
            <p>I'm putting my latest work together. Check back soon.</p>
          </div>
        )}

        <div className="projects-more">
          <button type="button" className="link-button" onClick={() => setModalOpen(true)}>
            All Projects <FiChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && <AllProjectsModal projects={sortedProjects} onClose={() => setModalOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
