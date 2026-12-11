import React from "react";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="sketch-footer">
      <div className="container sketch-footer__inner">
        <div className="sketch-footer__brand-col">
          <a href="#home" className="sketch-footer__brand">
            Aeron<span className="brand-dot">.</span>
          </a>
          <p className="sketch-footer__copyright">
            &copy; 2026 Aeron Jhed V. Lachano. Built with Next.js &amp; TypeScript.
          </p>
        </div>

        <nav className="sketch-footer__nav" aria-label="Footer navigation">
          <a href="#about" className="sketch-footer__nav-link">
            About
          </a>
          <a href="#projects" className="sketch-footer__nav-link">
            Projects
          </a>
          <a href="#skills" className="sketch-footer__nav-link">
            Skills
          </a>
          <a href="#certificates" className="sketch-footer__nav-link">
            Certificates
          </a>
          <a href="#contact" className="sketch-footer__nav-link">
            Contact
          </a>
        </nav>

        <div className="sketch-footer__socials">
          <a
            href="mailto:aeronlachano@gmail.com"
            className="sketch-footer__social-btn"
            aria-label="Send email to Aeron"
            title="Email"
          >
            <MailIcon size={17} />
          </a>
          <a
            href="https://github.com/Lakano2499"
            target="_blank"
            rel="noopener noreferrer"
            className="sketch-footer__social-btn"
            aria-label="Aeron's GitHub profile"
            title="GitHub"
          >
            <GitHubIcon size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/aeron-jhed-lachano-a6b87637b/"
            target="_blank"
            rel="noopener noreferrer"
            className="sketch-footer__social-btn"
            aria-label="Aeron's LinkedIn profile"
            title="LinkedIn"
          >
            <LinkedInIcon size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
