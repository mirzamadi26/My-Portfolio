import React, { useState, useMemo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import Reveal from "../Reveal";
import { PROJECTS_DATA, PROJECT_CATEGORIES } from "../../data/projectsData";

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const getCategoryCount = (category) => {
    if (category === "All") return PROJECTS_DATA.length;
    return PROJECTS_DATA.filter((p) => p.category === category).length;
  };

  return (
    <Container fluid className="project-section page-section">
      <Particle />
      <Container>
        <Reveal>
          <div className="page-header-center">
            <span className="section-eyebrow">PORTFOLIO SHOWCASE</span>
            <h1 className="page-hero-title">
              My Recent <span className="gradient-text">Mobile Works</span>
            </h1>
            <p className="page-hero-subtitle">
              A curated collection of{" "}
              <span className="text-highlight">Flutter</span> mobile
              applications built for real-world scale across Android and iOS.
            </p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  type="button"
                  key={category}
                  role="tab"
                  aria-selected={active}
                  className={`filter-pill ${active ? "active" : ""}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  <span>{category}</span>
                  <span className="filter-count">{getCategoryCount(category)}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Row className="g-4 projects-grid-row">
          {filteredProjects.map((project, idx) => (
            <Col lg={6} md={6} key={project.id} className="d-flex">
              <Reveal delay={(idx % 4) * 70} className="w-100 d-flex">
                <ProjectCard {...project} />
              </Reveal>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
