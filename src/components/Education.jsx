import { education } from "../data/portfolioData";
import "./Education.css";

export default function Education() {
  return (
    <div className="education">
      <p className="section-label">05 — Education</p>
      <h2 className="section-title">Academic Background</h2>

      <div className="education-grid">
        {education.map((edu, i) => (
          <div key={i} className={`card edu-card ${i === 0 ? "edu-primary" : ""}`}>
            <div className="edu-icon">{edu.icon}</div>
            <div className="edu-content">
              <span className="tag teal">{edu.period}</span>
              <h3 className="edu-institution">{edu.institution}</h3>
              <p className="edu-degree">{edu.degree}</p>
              {i === 0 && (
                <div className="edu-badge">
                  <span className="status-dot" style={{ background: "var(--teal)" }} />
                  <span className="edu-current">Currently Enrolled</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
