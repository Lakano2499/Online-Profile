"use client";

import React, { useState, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const navItems: NavItem[] = [
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Certificates", href: "#certificates", id: "certificates" },
  { label: "Contact", href: "#contact", id: "contact" }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;

      if (isAtBottom) {
        setActiveSection("contact");
        return;
      }

      const activationPoint = window.scrollY + 140;

      const allSections = [
        { id: "contact", linkedId: "contact" },
        { id: "certificates", linkedId: "certificates" },
        { id: "education", linkedId: "experience" },
        { id: "experience", linkedId: "experience" },
        { id: "skills", linkedId: "skills" },
        { id: "projects", linkedId: "projects" },
        { id: "about", linkedId: "about" },
        { id: "home", linkedId: "home" }
      ];

      for (const sec of allSections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= activationPoint) {
          setActiveSection(sec.linkedId);
          return;
        }
      }

      setActiveSection("home");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`sketch-navbar-wrap ${isScrolled ? "is-scrolled" : ""}`}>
      <nav
        className="sketch-navbar container"
        role="navigation"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="sketch-navbar__brand"
          onClick={() => {
            setActiveSection("home");
            closeMenu();
          }}
        >
          <span className="brand-ink">Aeron</span>
          <span className="brand-dot">.</span>
        </a>

        <div className="sketch-navbar__links-desktop">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`sketch-navbar__link ${activeSection === item.id ? "is-active" : ""
                }`}
              onClick={() => setActiveSection(item.id)}
            >
              {item.label}
            </a>
          ))}

          <span className="sketch-navbar__divider" aria-hidden="true" />

          <div className="nav-toggle-wrap">
            <ThemeToggle />
          </div>

          <a
            href="/assets/docs/aeron-jhed-lachano-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="sketch-navbar__cv-btn"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          className="sketch-navbar__mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <span className={`hamburger-box ${isOpen ? "is-active" : ""}`}>
            <span className="hamburger-inner" />
          </span>
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`sketch-navbar__mobile-drawer ${isOpen ? "is-open" : ""}`}
        aria-hidden={!isOpen}
      >
        <div className="mobile-drawer-inner container">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`mobile-link ${activeSection === item.id ? "is-active" : ""
                }`}
              onClick={() => {
                setActiveSection(item.id);
                closeMenu();
              }}
            >
              {item.label}
            </a>
          ))}

          <div className="mobile-toggle-item">
            <span className="mobile-toggle-label">Theme</span>
            <ThemeToggle />
          </div>

          <a
            href="/assets/docs/aeron-jhed-lachano-cv.pdf"
            download="Aeron_Jhed_Lachano_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary btn--sm mobile-cv-btn"
            onClick={closeMenu}
          >
            Download Resume
          </a>
        </div>
      </div>
    </header>
  );
}
