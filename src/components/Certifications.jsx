import { certificates } from "../data/portfolioData";
import "./Certifications.css";

const certIcons = ["", "", "", ""];

export default function Certifications() {
  return (
    <div className="certifications">
      <p className="section-label">06 — Certifications</p>
      <h2 className="section-title">Credentials</h2>

      <div className="cert-grid">
        {certificates.map((cert, i) => (
          <div key={i} className="card cert-card">
            <div className="cert-icon">{certIcons[i]}</div>
            <div className="cert-body">
              <p className="cert-name">{cert}</p>
              <span className="tag">Certified</span>
            </div>
            <div className="cert-check">✓</div>
          </div>
        ))}
      </div>
    </div>
  );
}
