import React from "react";
import Image from "next/image";
import { Project } from "@/data/projects";
import { ExternalLinkIcon, GitHubIcon } from "./Icons";

interface ProjectCardProps {
  project: Project;
  variant?: "flagship" | "standard";
  onOpenDetails: (project: Project, e?: React.MouseEvent<HTMLElement>) => void;
}

export function ProjectCard({
  project,
  variant = "standard",
  onOpenDetails
}: ProjectCardProps) {
  const isFlagship = variant === "flagship";
  const primaryLink = project.links[0];

  return (
    <article
      className={`sketch-card sketch-project-card ${isFlagship ? "sketch-project-card--flagship" : ""
        }`}
      id={`project-${project.id}`}
    >
      {/* Interactive Media Preview Button */}
      <button
        type="button"
        onClick={(e) => onOpenDetails(project, e)}
        className="sketch-project-card__media-btn"
        aria-label={`Open case study for ${project.title}`}
      >
        <div className="sketch-project-card__image-frame">
          {project.badge && (
            <span className="sketch-project-card__badge">{project.badge}</span>
          )}

          {project.image ? (
            <div className="sketch-project-card__image-wrap">
              <Image
                src={project.image}
                alt={project.imageAlt || project.title}
                fill
                sizes={
                  isFlagship
                    ? "(max-width: 900px) 100vw, 55vw"
                    : "(max-width: 768px) 100vw, 48vw"
                }
                className="sketch-project-card__img"
              />
            </div>
          ) : null}
        </div>
      </button>

      {/* Card Body */}
      <div className="sketch-project-card__body">
        <div className="sketch-project-card__meta-row">
          <span className="sketch-project-card__category">
            {project.category}
          </span>
          <span className="sketch-project-card__date">{project.date}</span>
        </div>

        <div className="sketch-project-card__top-row">
          <h3 className="sketch-project-card__title">{project.title}</h3>
          {project.sketchNote && (
            <span className="handwritten-chip" aria-hidden="true">
              {project.sketchNote}
            </span>
          )}
        </div>

        <p className="sketch-project-card__summary">{project.summary}</p>

        {isFlagship && (
          <div className="sketch-project-card__role-note">
            <span className="role-label">My Role:</span> {project.contribution}
          </div>
        )}

        <div className="sketch-tech-list">
          {project.tech.slice(0, isFlagship ? 5 : 4).map((t) => (
            <span key={t} className="sketch-tech-tag">
              {t}
            </span>
          ))}
        </div>

        <div className="sketch-project-card__footer">
          <button
            type="button"
            onClick={(e) => onOpenDetails(project, e)}
            className="btn btn--primary btn--sm"
          >
            <span>View Case Study</span>
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </button>

          {primaryLink && (
            <a
              href={primaryLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--sm"
            >
              {primaryLink.label.toLowerCase().includes("github") ? (
                <GitHubIcon size={15} />
              ) : (
                <ExternalLinkIcon size={15} />
              )}
              <span>{primaryLink.label}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
