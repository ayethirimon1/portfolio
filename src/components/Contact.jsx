import { personalInfo } from "../data/portfolioData";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact">
      <p className="section-label">07 — Contact</p>
      <h2 className="section-title">Let's Connect</h2>

      <div className="contact-layout">
        <div className="card contact-main">
          <div className="contact-intro">
            <p>
              I'm a Singapore Polytechnic IT student, with hands-on internship
experience in full-stack development and government API integration. Feel free to
reach out for any enquiries regarding my application or projects.
            </p>
          </div>

          <div className="contact-links">
            <a href={`mailto:${personalInfo.email}`} className="contact-link-item">
              <div className="contact-link-icon">✉</div>
              <div className="contact-link-body">
                <span className="contact-link-label">Email</span>
                <span className="contact-link-value">{personalInfo.email}</span>
              </div>
              <svg className="contact-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>

            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link-item">
              <div className="contact-link-icon">in</div>
              <div className="contact-link-body">
                <span className="contact-link-label">LinkedIn</span>
                <span className="contact-link-value">Connect with me</span>
              </div>
              <svg className="contact-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>

            {/* <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-link-item">
              <div className="contact-link-icon">&lt;/&gt;</div>
              <div className="contact-link-body">
                <span className="contact-link-label">GitHub</span>
                <span className="contact-link-value">See my code</span>
              </div>
              <svg className="contact-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a> */}
          </div>
        </div>

        <div className="contact-aside">
          <div className="card contact-location-card">
            <div className="location-pin"></div>
            <h3 className="location-title">Based In</h3>
            <p className="location-name">Singapore</p>
            <p className="location-sub">Open to opportunities globally</p>
          </div>
          <div className="card contact-status-card">
            <div className="status-row">
              <span className="status-dot" />
              {/* <span className="status-text">Applying to NTU</span> */}
            </div>
            <p className="status-desc">
              Seeking admission to universities with a background in full-stack development and real-world deployment experience.
            </p>
          </div>
        </div>
      </div>

      <div className="contact-footer">
        <p className="footer-text">
          Built with <span className="footer-heart">♥</span> by Aye Thiri Mon ·{" "}
          <span className="footer-mono">React + CSS</span>
        </p>
      </div>
    </div>
  );
}
