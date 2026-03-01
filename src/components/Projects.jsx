import { useState } from "react";
import { projects } from "../data/portfolioData";
import "./Projects.css";

const categoryColors = {
  Academic: "teal",
  Hackathon: "accent",
  Internship: "accent",
};

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Internship", "Academic", "Hackathon"];
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="projects">
      <p className="section-label">03 — Projects</p>
      <h2 className="section-title">What I've Built</h2>

      <div className="project-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
            <span className="filter-count">
              {cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length}
            </span>
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map((project, i) => (
          <div key={i} className={`card project-card ${project.category === "Hackathon" ? "hackathon" : ""}`}>
            <div className="project-top">
              <div className="project-header">
                <span className={`tag ${categoryColors[project.category]}`}>{project.category}</span>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link-btn" aria-label="Watch project">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    Watch Demo
                  </a>
                )}
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
            </div>
            <div className="project-tech">
              {project.tech.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
