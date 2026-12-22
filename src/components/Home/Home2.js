import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiFillMail,
  AiOutlineCopy,
  AiOutlineCheck,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { FiSmartphone, FiMapPin, FiCreditCard } from "react-icons/fi";
import Reveal from "../Reveal";

function Home2() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("mirzahammad149@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const pillars = [
    {
      icon: FiSmartphone,
      title: "Cross-Platform Craft",
      desc: "Pixel-accurate widgets, responsive layouts, and 60fps animations for both iOS & Android.",
    },
    {
      icon: FiMapPin,
      title: "Real-Time & Maps",
      desc: "Live geolocation tracking, dispatch workflows, Firebase sync, and push notifications.",
    },
    {
      icon: FiCreditCard,
      title: "Payments & Launches",
      desc: "Stripe integration, REST APIs, AdMob, and full App Store & Google Play deployment.",
    },
  ];

  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center gy-5">
          <Col lg={8}>
            <Reveal>
              <div className="glass-panel intro-glass-card">
                <span className="section-eyebrow">INTRODUCTION</span>
                <h2 className="section-title mb-4">
                  Let Me <span className="gradient-text">Introduce</span> Myself
                </h2>

                <p className="intro-lead">
                  I am a passionate{" "}
                  <span className="text-highlight">Flutter Developer</span> with
                  a deep love for creating intuitive, engaging mobile
                  applications. My journey in software engineering has led me to
                  specialize in turning complex product ideas into seamless
                  mobile experiences.
                </p>

                <p className="intro-sub">
                  I focus on building cross-platform applications using{" "}
                  <span className="text-highlight">Flutter &amp; Dart</span>,
                  pairing expressive UI with reliable backends like Firebase and
                  custom REST APIs to deliver high-performance apps across
                  mobility, e-commerce, sports, fintech, and AI.
                </p>

                <div className="pillars-grid">
                  {pillars.map((pillar) => {
                    const Icon = pillar.icon;
                    return (
                      <div className="pillar-card" key={pillar.title}>
                        <div className="pillar-icon-wrap">
                          <Icon />
                        </div>
                        <h3>{pillar.title}</h3>
                        <p>{pillar.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </Col>

          <Col lg={4} className="myAvtar-col">
            <Reveal delay={140} direction="scale">
              <div className="avatar-spotlight-wrap">
                <Tilt
                  tiltMaxAngleX={12}
                  tiltMaxAngleY={12}
                  glareEnable={true}
                  glareMaxOpacity={0.2}
                  glareColor="#ffffff"
                  glareBorderRadius="999px"
                  scale={1.03}
                >
                  <div className="avatar-ring">
                    <img src={myImg} className="img-fluid avatar-img" alt="Muhammad Hammad avatar" />
                  </div>
                </Tilt>
              </div>
            </Reveal>
          </Col>
        </Row>

        <Reveal delay={160}>
          <div className="connect-banner">
            <span className="section-eyebrow">GET IN TOUCH</span>
            <h2 className="connect-title">
              Let’s build something{" "}
              <span className="gradient-text">extraordinary</span>
            </h2>
            <p className="connect-subtitle">
              Have a mobile app idea or looking for a dedicated Flutter engineer?
              Feel free to connect with me.
            </p>

            <div className="connect-actions">
              <ul className="home-about-social-links">
                <li className="social-icons">
                  <a
                    href="https://github.com/mirzamadi26"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="home-social-icons"
                  >
                    <AiFillGithub />
                  </a>
                </li>
                <li className="social-icons">
                  <a
                    href="https://www.linkedin.com/in/muhammad-hammad-1700b8220/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="home-social-icons"
                  >
                    <FaLinkedinIn />
                  </a>
                </li>
                <li className="social-icons">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=mirzahammad149@gmail.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Email"
                    className="home-social-icons"
                  >
                    <AiFillMail />
                  </a>
                </li>
              </ul>

              <button
                type="button"
                className="copy-email-btn"
                onClick={handleCopyEmail}
              >
                {copied ? <AiOutlineCheck className="text-emerald" /> : <AiOutlineCopy />}
                <span>
                  {copied ? "Copied mirzahammad149@gmail.com!" : "mirzahammad149@gmail.com"}
                </span>
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </Container>
  );
}

export default Home2;
