import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiOutlineArrowRight, AiOutlineFileText } from "react-icons/ai";
import Home2 from "./Home2";
import Type from "./Type";
import HeroArt from "./HeroArt";
import Reveal from "../Reveal";
import ProjectCard from "../Projects/ProjectCards";
import { PROJECTS_DATA } from "../../data/projectsData";

function Home() {
  const featuredProjects = PROJECTS_DATA.filter((p) => p.featured);

  return (
    <section className="home-page-root">
      <Container fluid className="home-section" id="home">

        <Container className="home-content">
          <Row className="align-items-center gy-5">
            <Col lg={7} className="home-header">
              <Reveal delay={60}>
                <div className="hero-badge">
                  <span className="status-dot" />
                  <span>Available for Mobile App Projects · Flutter Specialist</span>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <p className="hero-greeting">
                  Hi there{" "}
                  <span className="wave" role="img" aria-label="wave">
                    👋🏻
                  </span>
                  , I’m
                </p>
                <h1 className="hero-display-name">
                  Muhammad <span className="gradient-text">Hammad</span>
                </h1>
              </Reveal>

              <Reveal delay={220}>
                <Type />
              </Reveal>

              <Reveal delay={300}>
                <p className="hero-subtitle">
                  I architect and ship sleek, production-grade{" "}
                  <span className="text-highlight">iOS &amp; Android</span>{" "}
                  applications with Flutter—combining fluid animations, real-time
                  backends, and pixel-accurate UI that users genuinely love.
                </p>
              </Reveal>

              <Reveal delay={380}>
                <div className="hero-cta-row">
                  <Link to="/project" className="btn-brand-primary">
                    <span>Explore {PROJECTS_DATA.length}+ Projects</span>
                    <AiOutlineArrowRight className="btn-arrow" />
                  </Link>
                  <Link to="/resume" className="btn-brand-ghost">
                    <AiOutlineFileText />
                    <span>View Resume</span>
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={460}>
                <div className="hero-metrics-grid">
                  <div className="metric-item">
                    <span className="metric-value">4+ Yrs</span>
                    <span className="metric-label">Flutter Experience</span>
                  </div>
                  <div className="metric-divider" />
                  <div className="metric-item">
                    <span className="metric-value">{PROJECTS_DATA.length}+</span>
                    <span className="metric-label">Production Apps</span>
                  </div>
                  <div className="metric-divider" />
                  <div className="metric-item">
                    <span className="metric-value">iOS &amp; Android</span>
                    <span className="metric-label">Store Launches</span>
                  </div>
                </div>
              </Reveal>
            </Col>

            <Col lg={5} className="hero-visual-col">
              <Reveal delay={200} direction="scale">
                <HeroArt />
              </Reveal>
            </Col>
          </Row>
        </Container>
      </Container>

      {/* Featured Works Preview */}
      <Container fluid className="featured-section">
        <Container>
          <Reveal>
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow">SELECTED WORK</span>
                <h2 className="section-title">
                  Featured <span className="gradient-text">Mobile Apps</span>
                </h2>
              </div>
              <Link to="/project" className="section-view-all">
                <span>View All {PROJECTS_DATA.length} Apps</span>
                <AiOutlineArrowRight />
              </Link>
            </div>
          </Reveal>

          <Row className="g-4">
            {featuredProjects.map((project, idx) => (
              <Col lg={6} md={6} key={project.id} className="d-flex">
                <Reveal delay={idx * 90} className="w-100 d-flex">
                  <ProjectCard {...project} />
                </Reveal>
              </Col>
            ))}
          </Row>
        </Container>
      </Container>

      <Home2 />
    </section>
  );
}

export default Home;
