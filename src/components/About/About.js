import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";
import Reveal from "../Reveal";
const JOURNEY_ITEMS = [
  {
    period: "Aug 2024 – Nov 2026",
    title: "Senior Flutter Developer",
    org: "IT Coderz · Remote",
    summary:
      "Developed and shipped production-ready Flutter applications for Android and iOS, including Olive Christian Radio, Taalamu News, and Up4Grabs. Integrated OpenAI-powered chat assistants, recommendation systems, background audio playback, push notifications, deep linking, real-time job bidding, and geo-based matching. Optimized app performance, developed advanced UI/UX components, and integrated REST APIs and backend services.",
  },
  {
    period: "Nov 2023 – Jul 2024",
    title: "Flutter Developer",
    org: "Webrange Solutions · On-site",
    summary:
      "Built cross-platform Flutter applications for Android and iOS, designed and implemented complex custom UI/UX widgets, integrated third-party APIs and backend services, and improved application performance while collaborating with developers and designers.",
  },
  {
    period: "Apr 2022 – Oct 2023",
    title: "Flutter Developer",
    org: "Shaudan Private Limited · Hybrid",
    summary:
      "Built a complete B2B e-commerce mobile application and its admin panel from scratch using Flutter and Firebase. Also contributed as a Database Consultant and Product Advisor, helping shape data architecture and product decisions.",
  },
  {
    period: "Sep 2019 – Aug 2023",
    title: "BS in Computer Software Engineering",
    org: "University of Gujrat · Pakistan",
    summary:
      "Graduated in Computer Software Engineering, developing a strong foundation in software development, programming, database management, and application engineering. Worked on Android and AI-assisted mobile projects, including Java Native services and ML-based emotion detection.",
  },
];

function About() {
  return (
    <Container fluid className="about-section page-section">
      <Particle />
      <Container>
        <Reveal>
          <div className="page-header-center">
            <span className="section-eyebrow">ABOUT ME</span>
            <h1 className="page-hero-title">
              Know Who <span className="gradient-text">I Am</span>
            </h1>
            <p className="page-hero-subtitle">
              Passionate about crafting mobile apps where clean engineering meets
              effortless visual polish.
            </p>
          </div>
        </Reveal>

        <Row className="align-items-center gy-5 mb-5">
          <Col lg={7}>
            <Reveal delay={80}>
              <Aboutcard />
            </Reveal>
          </Col>
          <Col lg={5} className="about-img">
            <Reveal delay={160} direction="scale">
              <div className="about-illustration-frame">
                <img
                  src={laptopImg}
                  alt="Muhammad Hammad working on mobile apps"
                  className="img-fluid about-illustration-img"
                />
              </div>
            </Reveal>
          </Col>
        </Row>

        <div className="stack-section-block">
          <Reveal>
            <div className="section-sub-header">
              <span className="section-eyebrow">BACKGROUND</span>
              <h2 className="project-heading">
                Experience &amp; <span className="gradient-text">Education</span>
              </h2>
            </div>
          </Reveal>

          <Row className="g-4">
            {JOURNEY_ITEMS.map((item, idx) => (
              <Col lg={4} md={6} key={item.title}>
                <Reveal delay={idx * 90}>
                  <div className="glass-panel journey-card">
                    <span className="journey-period">{item.period}</span>
                    <h3 className="journey-title">{item.title}</h3>
                    <div className="journey-org">{item.org}</div>
                    <p className="journey-summary">{item.summary}</p>
                  </div>
                </Reveal>
              </Col>
            ))}
          </Row>
        </div>

        <div className="stack-section-block">
          <Reveal>
            <div className="section-sub-header">
              <span className="section-eyebrow">CORE CAPABILITIES</span>
              <h2 className="project-heading">
                Professional <span className="gradient-text">Skillset</span>
              </h2>
            </div>
          </Reveal>
          <Techstack />
        </div>

        <div className="stack-section-block">
          <Reveal>
            <div className="section-sub-header">
              <span className="section-eyebrow">WORKFLOW</span>
              <h2 className="project-heading">
                <span className="gradient-text">Tools</span> I Use
              </h2>
            </div>
          </Reveal>
          <Toolstack />
        </div>

        <Github />
      </Container>
    </Container>
  );
}

export default About;
