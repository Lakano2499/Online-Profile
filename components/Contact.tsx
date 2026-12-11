"use client";

import React, { useState } from "react";
import {
  MailIcon,
  PhoneIcon,
  GitHubIcon,
  LinkedInIcon,
  MapPinIcon,
  CopyIcon,
  CheckIcon
} from "./Icons";

const EMAIL_ADDRESS = "aeronlachano@gmail.com";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for older clipboard environments
      const input = document.createElement("input");
      input.value = EMAIL_ADDRESS;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="section section--contact">
      <div className="container">
        <div className="sketch-section-header" data-reveal="heading">
          <span className="sketch-label">Get in Touch</span>
          <h2 className="sketch-section-title">Let&apos;s Connect</h2>
          <p className="sketch-section-subtitle">
            Open to OJT, internship, and entry-level software development
            opportunities. Reach out directly by email or connect below.
          </p>
        </div>

        <div className="sketch-contact__wrap" data-reveal-group>
          <div className="sketch-contact-card sketch-contact-card--primary">
            <div className="sketch-contact-card__icon-box">
              <MailIcon size={26} />
            </div>
            <div className="sketch-contact-card__content">
              <span className="sketch-contact-card__sublabel">
                Primary Contact &bull; Direct Email
              </span>
              <span className="sketch-contact-card__value">{EMAIL_ADDRESS}</span>
            </div>

            <div className="sketch-contact-card__actions">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="sketch-contact-copy-btn"
                aria-label="Copy email address to clipboard"
              >
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                <span>{copied ? "Copied!" : "Copy Email"}</span>
              </button>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="sketch-contact-email-btn"
                id="contact-email"
              >
                <span>Send Email</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <span className="sr-only" aria-live="polite">
            {copied ? `${EMAIL_ADDRESS} copied to clipboard.` : ""}
          </span>

          <div className="sketch-contact__secondary-row">
            <a
              href="tel:+639922740033"
              className="sketch-contact-card sketch-contact-card--secondary"
              id="contact-phone"
            >
              <div className="sketch-contact-card__icon-box">
                <PhoneIcon size={20} />
              </div>
              <div className="sketch-contact-card__content">
                <span className="sketch-contact-card__sublabel">Phone</span>
                <span className="sketch-contact-card__value">
                  +63 992 274 0033
                </span>
              </div>
            </a>

            <a
              href="https://github.com/Lakano2499"
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-contact-card sketch-contact-card--secondary"
              id="contact-github"
            >
              <div className="sketch-contact-card__icon-box">
                <GitHubIcon size={20} />
              </div>
              <div className="sketch-contact-card__content">
                <span className="sketch-contact-card__sublabel">GitHub</span>
                <span className="sketch-contact-card__value">Lakano2499</span>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/aeron-jhed-lachano-a6b87637b/"
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-contact-card sketch-contact-card--secondary"
              id="contact-linkedin"
            >
              <div className="sketch-contact-card__icon-box">
                <LinkedInIcon size={20} />
              </div>
              <div className="sketch-contact-card__content">
                <span className="sketch-contact-card__sublabel">LinkedIn</span>
                <span className="sketch-contact-card__value">
                  Aeron Jhed Lachano
                </span>
              </div>
            </a>
          </div>

          <div className="sketch-contact__location">
            <span className="location-pin" aria-hidden="true">
              <MapPinIcon size={18} />
            </span>
            <p className="location-text">
              <strong>Laguna, Philippines</strong> &mdash; Open to on-site OJT
              in Laguna and nearby areas, as well as remote software engineering
              opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
