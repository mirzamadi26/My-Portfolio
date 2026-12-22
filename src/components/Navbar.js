import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import { Link, useLocation } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
  AiOutlineMail,
} from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const location = useLocation();

  useEffect(() => {
    function scrollHandler() {
      updateNavbar(window.scrollY >= 24);
    }

    window.addEventListener("scroll", scrollHandler, { passive: true });
    scrollHandler();
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  const navItems = [
    { path: "/", label: "Home", icon: AiOutlineHome },
    { path: "/about", label: "About", icon: AiOutlineUser },
    { path: "/project", label: "Projects", icon: AiOutlineFundProjectionScreen },
    { path: "/resume", label: "Resume", icon: CgFileDocument },
  ];

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={`custom-navbar ${navColour ? "sticky" : ""}`}
    >
      <Container className="navbar-inner">
        <Navbar.Brand as={Link} to="/" className="brand-mark" onClick={() => updateExpanded(false)}>
          <span className="brand-logo-box">MH</span>
          <span className="brand-text-group">
            <span className="brand-name">Hammad</span>
            <span className="brand-status">
              <span className="status-dot" />
              Flutter Dev
            </span>
          </span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          className={expand ? "" : "collapsed"}
          onClick={() => updateExpanded(expand ? false : "expanded")}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>

        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto align-items-md-center nav-pill-group">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Nav.Item key={item.path}>
                  <Nav.Link
                    as={Link}
                    to={item.path}
                    className={`nav-pill-link ${isActive ? "active-route" : ""}`}
                    onClick={() => updateExpanded(false)}
                  >
                    <Icon className="nav-icon" />
                    <span>{item.label}</span>
                  </Nav.Link>
                </Nav.Item>
              );
            })}

            <Nav.Item className="ms-md-2 mt-2 mt-md-0">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mirzahammad149@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-cta-btn"
                onClick={() => updateExpanded(false)}
              >
                <AiOutlineMail />
                <span>Hire Me</span>
              </a>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
