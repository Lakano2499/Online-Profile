"use client";

import React, { useState, useRef, useCallback } from "react";
import { projectsData, Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(
    null
  );
  const triggerRef = useRef<HTMLElement | null>(null);

  const handleOpenDetails = (
    project: Project,
    e?: React.MouseEvent<HTMLElement>
  ) => {
    const idx = projectsData.findIndex((p) => p.id === project.id);
    if (idx !== -1) {
      triggerRef.current = e?.currentTarget || null;
      setSelectedProjectIndex(idx);
    }
  };

  const handleCloseModal = useCallback(() => {
    setSelectedProjectIndex(null);
    if (triggerRef.current) {
      triggerRef.current.focus({ preventScroll: true });
      triggerRef.current = null;
    }
  }, []);

  const flagshipProject = projectsData.find((p) => p.featured) || projectsData[0];
  const secondaryProjects = projectsData.filter(
    (p) => p.id !== flagshipProject?.id
  );

  return (
    <section id="projects" className="section section--projects">
      <div className="container">
        <div className="sketch-section-header" data-reveal="heading">
          <span className="sketch-label">Selected Work</span>
          <h2 className="sketch-section-title">Featured Projects</h2>
          <p className="sketch-section-subtitle">
            Applications and interactive experiences I&apos;ve built and
            contributed to across web, mobile, and 2D game development.
          </p>
        </div>

        {/* Editorial Showcase Grid: Flagship Hero Card + 2-Column Row */}
        <div className="sketch-projects__showcase" data-reveal-group>
          {flagshipProject && (
            <ProjectCard
              project={flagshipProject}
              variant="flagship"
              onOpenDetails={handleOpenDetails}
            />
          )}

          {secondaryProjects.length > 0 && (
            <div className="sketch-projects__secondary-grid">
              {secondaryProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="standard"
                  onOpenDetails={handleOpenDetails}
                />
              ))}
            </div>
          )}
        </div>

        {/* Interactive Project Details Modal */}
        {selectedProjectIndex !== null && projectsData[selectedProjectIndex] && (
          <ProjectModal
            project={projectsData[selectedProjectIndex]}
            projectIndex={selectedProjectIndex}
            totalProjects={projectsData.length}
            onClose={handleCloseModal}
            onSelectProject={(newIndex) => setSelectedProjectIndex(newIndex)}
          />
        )}
      </div>
    </section>
  );
}
