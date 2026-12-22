import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiFillGithub, AiFillMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-shell">
      <Container>
        <Row className="align-items-center gy-3">
          <Col lg={4} md={12} className="footer-brand-col">
            <div className="footer-brand">
              <span className="brand-logo-box brand-logo-sm">MH</span>
              <div>
                <div className="footer-name">Muhammad Hammad</div>
                <div className="footer-role">Senior Flutter Mobile Developer</div>
              </div>
            </div>
          </Col>

          <Col lg={4} md={6} className="footer-links-col">
            <nav className="footer-nav" aria-label="Footer navigation">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/project">Projects</Link>
              <Link to="/resume">Resume</Link>
            </nav>
            <p className="footer-copyright">
              Designed &amp; Built with precision · © {year} MH
            </p>
          </Col>

          <Col lg={4} md={6} className="footer-social-col">
            <ul className="footer-icons">
              <li className="social-icons">
                <a
                  href="https://github.com/mirzamadi26"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="footer-social-pill"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/muhammad-hammad-1700b8220/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="footer-social-pill"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=mirzahammad149@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email"
                  className="footer-social-pill"
                >
                  <AiFillMail />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
