import { useState, useEffect, useRef } from "react";
import { skills } from "../data/portfolioData";
import "./Skills.css";

function SkillBar({ name, level, delay }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="skill-item" ref={ref}>
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{
            width: animated ? `${level}%` : "0%",
            transitionDelay: `${delay * 0.06}s`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <div className="skills">
      <p className="section-label">02 — Skills</p>
      <h2 className="section-title">What I Work With</h2>

      <div className="skills-layout">
        <div className="card skills-technical">
          <h3 className="skills-group-title">Technical Skills</h3>
          <div className="skills-list">
            {skills.technical.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} delay={i} />
            ))}
          </div>
        </div>

        <div className="skills-right">
          <div className="card skills-soft-card">
            <h3 className="skills-group-title">Soft Skills</h3>
            <div className="soft-grid">
              {skills.soft.map((s, i) => (
                <div key={i} className="soft-item">
                  <div className="soft-icon">✦</div>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card skills-highlight-card">
            <div className="highlight-icon"></div>
            <h3 className="highlight-title">Full Stack Focus</h3>
            <p className="highlight-desc">
              From relational databases to responsive frontends — I build
              end-to-end applications with clean code and solid architecture.
            </p>
            <div className="highlight-tags">
              <span className="tag teal">Frontend</span>
              <span className="tag teal">Backend</span>
              <span className="tag teal">Databases</span>
              <span className="tag teal">Mobile</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
