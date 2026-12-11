import React from "react";
import Image from "next/image";
import {
  MapPinIcon,
  GraduationCapIcon,
  BuildingIcon,
  CalendarIcon
} from "./Icons";

interface MetaPill {
  id: string;
  label: string;
}

const metaPills: MetaPill[] = [
  { id: "location", label: "Laguna, Philippines" },
  { id: "degree", label: "BS Computer Science" },
  { id: "school", label: "LSPU — Sta. Cruz Campus" },
  { id: "year", label: "4th Year (2023 – Present)" }
];

function renderPillIcon(id: string) {
  switch (id) {
    case "location":
      return <MapPinIcon size={16} />;
    case "degree":
      return <GraduationCapIcon size={16} />;
    case "school":
      return <BuildingIcon size={16} />;
    default:
      return <CalendarIcon size={16} />;
  }
}

export function About() {
  return (
    <section id="about" className="section section--about">
      <div className="container">
        <div className="sketch-section-header" data-reveal="heading">
          <span className="sketch-label">Background</span>
          <h2 className="sketch-section-title">A Bit About Who I Am</h2>
          <p className="sketch-section-subtitle">
            Computer science student, software builder, and data analytics enthusiast.
          </p>
        </div>

        <div className="sketch-about__grid">
          <div
            className="sketch-about__portrait-wrap"
            data-reveal="card"
            data-tilt="left"
          >
            <div className="sketch-polaroid">
              <div className="sketch-polaroid__tape" aria-hidden="true" />
              <div className="sketch-polaroid__photo">
                <Image
                  src="/assets/img/profile-400.jpg"
                  alt="Aeron Jhed V. Lachano — portrait in formal attire"
                  width={340}
                  height={380}
                  className="sketch-polaroid__img"
                />
              </div>
              <div className="sketch-polaroid__footer">
                <span className="handwritten-caption">
                  Aeron Jhed V. Lachano
                </span>
              </div>
            </div>

            <div className="sketch-about__margin-note" aria-hidden="true">
              <span className="handwritten-note">
                &ldquo;Turning ideas into working software&rdquo;
              </span>
            </div>
          </div>

          <div
            className="sketch-about__bio-card"
            data-reveal="card"
            data-tilt="right"
          >
            <div className="sketch-about__bio-text">
              <p>
                I&apos;m a fourth-year Computer Science student at Laguna State
                Polytechnic University &mdash; Sta. Cruz Campus, preparing for a
                career in software development and data analytics. My academic
                projects span web applications, mobile platforms, machine learning,
                game design, and networking.
              </p>
              <p>
                I learn best by building practical solutions. Whether
                contributing interactive modules to a community fire safety
                education platform, structuring cross-platform mobile apps in
                Flutter, or analyzing datasets with Python, I enjoy the discipline
                of turning conceptual models into functional code. I&apos;m eager
                to bring this focus and curiosity to an OJT or internship role.
              </p>
            </div>

            <div className="sketch-about__pills">
              {metaPills.map((pill) => (
                <div key={pill.id} className="sketch-pill">
                  <span className="sketch-pill__icon" aria-hidden="true">
                    {renderPillIcon(pill.id)}
                  </span>
                  <span className="sketch-pill__text">{pill.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
