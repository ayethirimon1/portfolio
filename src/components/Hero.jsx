import { personalInfo } from "../data/portfolioData";
import "./Hero.css";

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="hero">
      {/* Decorative orbital rings */}
      <div className="orbital orbital-1" />
      <div className="orbital orbital-2" />
      <div className="orbital orbital-3" />

      <div className="hero-content">
        <div className="hero-badge fade-up">
          <span className="status-dot" />
          <span>Open to Internship Opportunities</span>
        </div>

        <h1 className="hero-name fade-up delay-1">
          {personalInfo.name.split(" ").map((word, i) => (
            <span key={i} className="name-word">{word}</span>
          ))}
        </h1>

        <div className="hero-title-row fade-up delay-2">
          <div className="title-line" />
          <p className="hero-role">{personalInfo.title}</p>
          <div className="title-line" />
        </div>

        <p className="hero-tagline fade-up delay-3">{personalInfo.tagline}</p>

        <div className="hero-tech-stack fade-up delay-4">
          {["JavaScript", "Java", "Node.js", "MySQL", "Kotlin", "React"].map((tech) => (
            <span key={tech} className="tech-pill">{tech}</span>
          ))}
        </div>

        <div className="hero-cta fade-up delay-5">
          <button className="btn btn-primary" onClick={() => scrollTo("projects")}>
            View Projects
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
          <button className="btn btn-outline" onClick={() => scrollTo("contact")}>
            Get In Touch
          </button>
        </div>
      </div>

      {/* Side decorations */}
      {/* <div className="hero-side-code fade-up delay-3">
        <span className="code-comment">// software developer</span>
        <span className="code-line"><span className="code-keyword">const</span> aye = {"{"}</span>
        <span className="code-line code-indent"><span className="code-key">passion</span>: <span className="code-string">"coding"</span>,</span>
        <span className="code-line code-indent"><span className="code-key">location</span>: <span className="code-string">"Singapore"</span>,</span>
        <span className="code-line code-indent"><span className="code-key">status</span>: <span className="code-string">"building"</span></span>
        <span className="code-line">{"}"}</span>
      </div> */}

      <div className="hero-scroll-hint">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </div>
  );
}
