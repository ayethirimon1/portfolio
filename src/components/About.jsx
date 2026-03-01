import { personalInfo, languages, workExperience } from "../data/portfolioData";
import "./About.css";

export default function About() {
  return (
    <div className="about">
      <p className="section-label">01 — About</p>
      <h2 className="section-title">Who I Am</h2>

      <div className="about-grid">
        <div className="about-text card">
          <p className="about-statement">{personalInfo.statement}</p>
          <div className="about-meta">
            <div className="meta-item">
              <span className="meta-icon"></span>
              <span>{personalInfo.location}</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon"></span>
              <span>{languages.join(" · ")}</span>
            </div>
          </div>
        </div>

        <div className="about-right">
          <div className="card about-work-card">
            <h3 className="about-sub">Work Experience</h3>
            <div className="work-list">
              {workExperience.map((job, i) => (
                <div key={i} className="work-item">
                  <div className="work-dot" />
                  <div>
                    <p className="work-role">{job.role}</p>
                    <span className="tag">{job.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card about-stats-card">
            <div className="stat-row">
              <div className="stat">
                <span className="stat-num">6+</span>
                <span className="stat-label">Projects Built</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">11+</span>
                <span className="stat-label">Tech Skills</span>
              </div>
              <div className="stat-divider" />
              <div className="stat">
                <span className="stat-num">4+</span>
                <span className="stat-label">Certificates</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
