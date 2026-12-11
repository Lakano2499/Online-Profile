"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Project, ProjectGalleryImage } from "@/data/projects";
import { GitHubIcon, ExternalLinkIcon } from "./Icons";

interface ProjectModalProps {
  project: Project;
  projectIndex: number;
  totalProjects: number;
  onClose: () => void;
  onSelectProject: (index: number) => void;
}

export function ProjectModal({
  project,
  projectIndex,
  totalProjects,
  onClose,
  onSelectProject
}: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isClosing, setIsClosing] = useState(false);
  const [isEnlarged, setIsEnlarged] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef<number>(0);
  const mainPreviewTriggerRef = useRef<HTMLButtonElement | null>(null);
  const enlargedOverlayRef = useRef<HTMLDivElement>(null);
  const enlargedCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setActiveImageIndex(0);
    setIsEnlarged(false);
  }, [project.id]);

  useEffect(() => {
    const scrollY =
      window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
    scrollPositionRef.current = scrollY;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
      const navbar = document.querySelector<HTMLElement>(".sketch-navbar-wrap");
      if (navbar) {
        navbar.style.paddingRight = `${scrollbarWidth}px`;
      }
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      const navbar = document.querySelector<HTMLElement>(".sketch-navbar-wrap");
      if (navbar) {
        navbar.style.paddingRight = "";
      }
    };
  }, []);

  const handleClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    setIsEnlarged(false);

    setTimeout(() => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      const navbar = document.querySelector<HTMLElement>(".sketch-navbar-wrap");
      if (navbar) {
        navbar.style.paddingRight = "";
      }

      const targetY = scrollPositionRef.current;
      const currentY =
        window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
      if (Math.abs(currentY - targetY) > 1) {
        const prevBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo({ top: targetY, left: 0, behavior: "instant" });
        document.documentElement.style.scrollBehavior = prevBehavior;
      }

      onClose();
    }, 240);
  }, [isClosing, onClose]);

  const openEnlarged = useCallback(() => {
    setIsEnlarged(true);
  }, []);

  const closeEnlarged = useCallback(() => {
    setIsEnlarged(false);
    setTimeout(() => {
      if (mainPreviewTriggerRef.current) {
        mainPreviewTriggerRef.current.focus({ preventScroll: true });
      }
    }, 50);
  }, []);

  const gallery: ProjectGalleryImage[] =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
      ? [
          {
            src: project.image,
            alt: project.imageAlt || project.title,
            caption: project.title,
            isPortrait: false
          }
        ]
      : [];

  const currentImage: ProjectGalleryImage | null =
    gallery[activeImageIndex] || gallery[0] || null;

  const nextImage = useCallback(() => {
    if (gallery.length <= 1) return;
    setActiveImageIndex((prev) => (prev < gallery.length - 1 ? prev + 1 : 0));
  }, [gallery.length]);

  const prevImage = useCallback(() => {
    if (gallery.length <= 1) return;
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : gallery.length - 1));
  }, [gallery.length]);

  useEffect(() => {
    if (isEnlarged && enlargedCloseBtnRef.current) {
      enlargedCloseBtnRef.current.focus({ preventScroll: true });
    }
  }, [isEnlarged]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        if (isEnlarged) {
          closeEnlarged();
        } else {
          handleClose();
        }
        return;
      }

      if (isEnlarged) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          prevImage();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          nextImage();
        }

        if (e.key === "Tab" && enlargedOverlayRef.current) {
          const focusable = enlargedOverlayRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length === 0) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (e.shiftKey) {
            if (document.activeElement === first) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
        return;
      }

      if (e.key === "ArrowLeft") {
        if (e.altKey && projectIndex > 0) {
          e.preventDefault();
          onSelectProject(projectIndex - 1);
        } else if (gallery.length > 1) {
          e.preventDefault();
          prevImage();
        }
      }

      if (e.key === "ArrowRight") {
        if (e.altKey && projectIndex < totalProjects - 1) {
          e.preventDefault();
          onSelectProject(projectIndex + 1);
        } else if (gallery.length > 1) {
          e.preventDefault();
          nextImage();
        }
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    const timer = setTimeout(() => {
      if (modalRef.current && !isEnlarged) {
        const closeBtn = modalRef.current.querySelector<HTMLElement>(
          ".sketch-project-modal__close-btn"
        );
        if (closeBtn) {
          closeBtn.focus({ preventScroll: true });
        } else {
          modalRef.current.focus({ preventScroll: true });
        }
      }
    }, 50);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timer);
    };
  }, [
    isEnlarged,
    closeEnlarged,
    handleClose,
    onSelectProject,
    projectIndex,
    totalProjects,
    gallery.length,
    nextImage,
    prevImage
  ]);

  return (
    <div
      className={`sketch-modal-overlay ${isClosing ? "is-closing" : "is-open"}`}
      onClick={handleClose}
      role="presentation"
    >
      <div
        ref={modalRef}
        className={`sketch-modal sketch-project-modal ${
          isClosing ? "is-closing" : "is-open"
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dedicated Modal Header Bar (prevents close button from overlapping metadata) */}
        <div className="sketch-project-modal__header">
          <div className="sketch-project-modal__header-meta">
            <span className="sketch-project-modal__header-kicker">
              {project.category}
            </span>
            <span className="sketch-project-modal__header-sep" aria-hidden="true">
              &middot;
            </span>
            <span className="sketch-project-modal__header-count">
              Project {String(projectIndex + 1).padStart(2, "0")} of{" "}
              {String(totalProjects).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="sketch-modal__close-btn sketch-project-modal__close-btn"
            aria-label="Close project details"
            title="Close (Esc)"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Main Scrollable Content Area */}
        <div className="sketch-project-modal__body">
          <div className="sketch-project-modal__top-grid">
            {/* Left: Gallery Column */}
            <div className="sketch-project-modal__gallery">
              <div className="sketch-gallery__main-wrap">
                <button
                  ref={mainPreviewTriggerRef}
                  type="button"
                  onClick={openEnlarged}
                  className={`sketch-gallery__main-frame sketch-gallery__main-frame--clickable ${
                    currentImage?.isPortrait
                      ? "sketch-gallery__main-frame--portrait-stage"
                      : ""
                  }`}
                  aria-label={`Enlarge screenshot ${activeImageIndex + 1}: ${
                    currentImage?.caption || project.title
                  }`}
                  title="Click to view full image"
                >
                  {currentImage && currentImage.src ? (
                    currentImage.isPortrait ? (
                      <div className="sketch-gallery__phone-frame">
                        <Image
                          src={currentImage.src}
                          alt={currentImage.alt || project.title}
                          width={412}
                          height={915}
                          className="sketch-gallery__main-img sketch-gallery__main-img--portrait"
                          priority
                        />
                      </div>
                    ) : (
                      <div className="sketch-gallery__img-wrap">
                        <Image
                          src={currentImage.src}
                          alt={currentImage.alt || project.title}
                          width={800}
                          height={500}
                          className="sketch-gallery__main-img"
                          priority
                        />
                      </div>
                    )
                  ) : null}

                  <span className="sketch-gallery__zoom-badge" aria-hidden="true">
                    ⤢ Full View
                  </span>
                </button>

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage();
                      }}
                      className="sketch-gallery__nav-arrow sketch-gallery__nav-arrow--prev"
                      aria-label="Previous screenshot in gallery"
                      title="Previous screenshot (Left Arrow)"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage();
                      }}
                      className="sketch-gallery__nav-arrow sketch-gallery__nav-arrow--next"
                      aria-label="Next screenshot in gallery"
                      title="Next screenshot (Right Arrow)"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              {currentImage && currentImage.caption && (
                <div className="sketch-gallery__caption-bar">
                  <span className="sketch-gallery__caption-text">
                    {currentImage.caption}
                  </span>
                  {gallery.length > 1 && (
                    <span className="sketch-gallery__counter">
                      {activeImageIndex + 1} / {gallery.length}
                    </span>
                  )}
                </div>
              )}

              {gallery.length > 1 && (
                <div
                  className="sketch-gallery__thumbnails"
                  role="tablist"
                  aria-label="Project screenshot thumbnails"
                >
                  {gallery.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeImageIndex}
                      aria-label={`Show screenshot ${idx + 1}: ${img.caption}`}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`sketch-gallery__thumb-btn ${
                        idx === activeImageIndex ? "is-selected" : ""
                      }`}
                    >
                      {img.src ? (
                        <Image
                          src={img.src}
                          alt=""
                          width={90}
                          height={60}
                          className={`sketch-gallery__thumb-img ${
                            img.isPortrait ? "sketch-gallery__thumb-img--portrait" : ""
                          }`}
                        />
                      ) : null}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Project Information Column */}
            <div className="sketch-project-modal__info">
              <div className="sketch-meta-box">
                <div className="sketch-meta-box__item">
                  <span className="meta-kicker">Scope</span>
                  <span className="meta-val">{project.scope}</span>
                </div>
                <div className="sketch-meta-box__divider" aria-hidden="true" />
                <div className="sketch-meta-box__item">
                  <span className="meta-kicker">Date</span>
                  <span className="meta-val">{project.date}</span>
                </div>
                <div className="sketch-meta-box__divider" aria-hidden="true" />
                <div className="sketch-meta-box__item">
                  <span className="meta-kicker">Role</span>
                  <span className="meta-val">{project.role}</span>
                </div>
              </div>

              <div className="sketch-project-modal__header-title-wrap">
                {project.badge && (
                  <span className="sketch-flagship-chip">{project.badge}</span>
                )}
                <h3 id="modal-project-title" className="sketch-project-modal__title">
                  {project.title}
                </h3>
              </div>

              <div className="sketch-tech-list">
                {project.tech.map((t) => (
                  <span key={t} className="sketch-tech-tag">
                    {t}
                  </span>
                ))}
              </div>

              <div className="sketch-project-modal__section">
                <h4 className="sketch-subheading">Project Overview</h4>
                <p className="sketch-project-modal__desc">{project.description}</p>
              </div>
            </div>
          </div>

          <div className="sketch-project-modal__bottom-area">
            <div className="sketch-project-modal__section">
              <h4 className="sketch-subheading">Role &amp; Contribution</h4>
              <div className="sketch-role-callout">
                <span className="role-pin" aria-hidden="true">
                  ›
                </span>
                <p className="role-text">{project.contribution}</p>
              </div>
            </div>

            {project.links.length > 0 && (
              <div className="sketch-project-modal__links">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${
                      link.isPrimary ? "btn--primary" : "btn--outline"
                    } btn--sm`}
                  >
                    {link.label.toLowerCase().includes("github") ? (
                      <GitHubIcon size={16} />
                    ) : (
                      <ExternalLinkIcon size={16} />
                    )}
                    <span>{link.label}</span>
                    <span className="btn-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="sketch-project-modal__footer">
          <button
            type="button"
            onClick={() => onSelectProject(projectIndex - 1)}
            disabled={projectIndex === 0}
            className="sketch-modal-footer__nav-btn sketch-modal-footer__nav-btn--prev"
            aria-label="Switch to previous project"
            title="Previous Project (Alt + Left Arrow)"
          >
            ‹ Previous Project
          </button>

          <div className="sketch-modal-footer__center">
            <span className="sketch-modal-footer__counter">
              {String(projectIndex + 1).padStart(2, "0")} /{" "}
              {String(totalProjects).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelectProject(projectIndex + 1)}
            disabled={projectIndex === totalProjects - 1}
            className="sketch-modal-footer__nav-btn sketch-modal-footer__nav-btn--next"
            aria-label="Switch to next project"
            title="Next Project (Alt + Right Arrow)"
          >
            Next Project ›
          </button>
        </div>

        {/* Layered Enlarged Fullscreen Viewer Overlay */}
        {isEnlarged && (
          <div
            ref={enlargedOverlayRef}
            className="sketch-enlarged-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged screenshot viewer"
            onClick={(e) => {
              e.stopPropagation();
              closeEnlarged();
            }}
          >
            <div
              className="sketch-enlarged-container"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sketch-enlarged-header">
                <div className="sketch-enlarged-meta">
                  <span className="sketch-enlarged-project-title">
                    {project.title}
                  </span>
                  <span className="sketch-enlarged-counter">
                    {activeImageIndex + 1} / {gallery.length}
                  </span>
                </div>
                <button
                  ref={enlargedCloseBtnRef}
                  type="button"
                  onClick={closeEnlarged}
                  className="sketch-enlarged-close-btn"
                  aria-label="Close enlarged viewer (Escape)"
                  title="Close (Esc)"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <div className="sketch-enlarged-viewport">
                {currentImage && currentImage.src ? (
                  <img
                    src={currentImage.src}
                    alt={currentImage.alt || project.title}
                    className={`sketch-enlarged-img ${
                      currentImage.isPortrait ? "sketch-enlarged-img--portrait" : ""
                    }`}
                  />
                ) : null}

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        prevImage();
                      }}
                      className="sketch-enlarged-nav-btn sketch-enlarged-nav-btn--prev"
                      aria-label="Previous image"
                      title="Previous (Left Arrow)"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        nextImage();
                      }}
                      className="sketch-enlarged-nav-btn sketch-enlarged-nav-btn--next"
                      aria-label="Next image"
                      title="Next (Right Arrow)"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              {currentImage && currentImage.caption && (
                <div className="sketch-enlarged-caption-bar">
                  <span className="sketch-enlarged-caption-text">
                    {currentImage.caption}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
