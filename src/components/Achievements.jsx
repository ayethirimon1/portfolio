import { achievements } from "../data/portfolioData";
import "./Achievements.css";

export default function Achievements() {
  return (
    <div className="achievements">
      <p className="section-label">04 — Achievements</p>
      <h2 className="section-title">Awards & Recognition</h2>

      <div className="achievements-timeline">
        {achievements.map((item, i) => (
          <div key={i} className="timeline-item fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
            {/* <div className="timeline-icon">{item.icon}</div> */}
            <div className="timeline-line" />
            <div className="card timeline-card">
              <div className="timeline-meta">
                <span className="tag teal">{item.period}</span>
              </div>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
