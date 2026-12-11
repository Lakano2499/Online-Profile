import React from "react";
import Image from "next/image";
import { SketchUnderline, SketchPaperclip } from "./SketchSvg";

export function Hero() {
  return (
    <section id="home" className="sketch-hero section">
      <div className="container">
        <div className="sketch-hero__inner">
          {/* Left: Text & Actions */}
          <div className="sketch-hero__content">
            <div className="sketch-hero__badge-wrap">
              <span className="sketch-status-pill">
                <span className="status-dot" aria-hidden="true" />
                Available for OJT / Internship &middot; Laguna &amp; Remote
              </span>
            </div>

            <p className="sketch-greeting">Hello, I&apos;m</p>

            <h1 className="sketch-hero__name">Aeron Jhed V. Lachano</h1>

            <div className="sketch-hero__headline-wrap">
              <p className="sketch-hero__headline">
                <span className="sketch-headline-highlight">
                  Computer Science Student &middot; Software Development &amp;
                  Data Analytics
                  <SketchUnderline className="sketch-hero-underline" />
                </span>
              </p>
            </div>

            <p className="sketch-hero__intro">
              Fourth-year Computer Science student at Laguna State Polytechnic
              University building web platforms, Flutter mobile apps, 2D games
              in Godot, and data-driven software &mdash; including the live{" "}
              <a
                href="https://bfpscberong.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-inline-link"
              >
                Berong SafeScape
              </a>{" "}
              fire safety platform.
            </p>

            <div className="sketch-hero__actions">
              <a href="#projects" className="btn btn--primary">
                <span>View Projects</span>
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a
                href="/assets/docs/aeron-jhed-lachano-cv.pdf"
                download="Aeron_Jhed_Lachano_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <span>Download CV</span>
                <span className="btn-arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>

            <div className="sketch-hero__proof-strip">
              <span className="proof-item">
                <span className="proof-dot" aria-hidden="true" />
                bfpscberong.app live
              </span>
              <span className="proof-sep" aria-hidden="true">
                /
              </span>
              <span className="proof-item">3 Featured Projects</span>
              <span className="proof-sep" aria-hidden="true">
                /
              </span>
              <span className="proof-item">BSCS, LSPU Sta. Cruz</span>
            </div>
          </div>

          {/* Right: Clipped Sketchbook Page with SafeScape Preview */}
          <div className="sketch-hero__visual">
            <div className="clipped-page">
              <div className="clipped-page__clip" aria-hidden="true">
                <SketchPaperclip className="paperclip-icon" />
              </div>

              <div className="clipped-page__tape" aria-hidden="true" />

              <div className="clipped-page__header">
                <div className="sheet-dots" aria-hidden="true">
                  <span className="dot dot--red" />
                  <span className="dot dot--amber" />
                  <span className="dot dot--green" />
                </div>
                <a
                  href="https://bfpscberong.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sheet-title-bar"
                  aria-label="Open live Berong SafeScape website"
                >
                  <span className="sheet-live-tag">LIVE</span>
                  <span className="sheet-url">bfpscberong.app</span>
                </a>
              </div>

              <a href="#projects" className="clipped-page__image-wrap">
                <Image
                  src="/assets/img/project-safescape.jpg"
                  alt="Screenshot of the Berong SafeScape fire safety platform"
                  width={640}
                  height={400}
                  priority
                  className="clipped-page__image"
                />
              </a>

              <div className="clipped-page__caption">
                <span className="caption-tag">Flagship Project</span>
                <span className="handwritten-caption">
                  Berong SafeScape &mdash; Task Master Module
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
