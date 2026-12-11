import React from "react";
import {
  focusAreasData,
  softSkillsData,
  technicalToolsData,
  type FocusArea
} from "@/data/skills";
import { CodeIcon, CpuIcon, NetworkIcon } from "./Icons";

function renderFocusIcon(icon: FocusArea["icon"]) {
  switch (icon) {
    case "code":
      return <CodeIcon size={18} />;
    case "brain":
      return <CpuIcon size={18} />;
    case "network":
      return <NetworkIcon size={18} />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="section section--skills">
      <div className="container">
        <div className="sketch-section-header" data-reveal="heading">
          <span className="sketch-label sketch-label--caps">CAPABILITIES</span>
          <h2 className="sketch-section-title">Skills &amp; Interests</h2>
        </div>

        <div className="skills-capabilities__grid" data-reveal-group>
          <div className="skills-panel">
            <h3 className="skills-panel__title">Focus Areas</h3>
            <div className="focus-area-list">
              {focusAreasData.map((item) => (
                <article key={item.id} className="focus-area-item">
                  <span className="focus-area-item__icon" aria-hidden="true">
                    {renderFocusIcon(item.icon)}
                  </span>
                  <div className="focus-area-item__body">
                    <div className="focus-area-item__header">
                      <h4 className="focus-area-item__title">{item.title}</h4>
                      <span
                        className={`focus-area-badge focus-area-badge--${item.badgeType}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <p className="focus-area-item__desc">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="skills-panel">
            <h3 className="skills-panel__title">Soft Skills</h3>
            <div className="soft-skills-list">
              {softSkillsData.map((skill) => (
                <span key={skill} className="soft-skill-pill">
                  {skill}
                </span>
              ))}
            </div>

            <div className="skills-panel__subblock">
              <h4 className="skills-panel__subtitle">
                Tools &amp; Technologies
              </h4>
              <div className="soft-skills-list">
                {technicalToolsData.map((tool) => (
                  <span
                    key={tool}
                    className="soft-skill-pill soft-skill-pill--tech"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
