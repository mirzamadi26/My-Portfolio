import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiFirebase,
  SiFlutter,
  SiDart,
  SiGithub,
  SiGit,
  SiContactlesspayment,
  SiAppstore,
  SiGoogleplay,
  SiSupabase,
} from "react-icons/si";
import Reveal from "../Reveal";

const TECH_ITEMS = [
  { name: "Dart", icon: SiDart, color: "#38bdf8" },
  { name: "Flutter", icon: SiFlutter, color: "#54c5f8" },
  { name: "Firebase", icon: SiFirebase, color: "#fbbf24" },
  { name: "Supabase", icon: SiSupabase, color: "#23a40cff" },
  { name: "GitHub", icon: SiGithub, color: "#101b2d" },
  { name: "Git", icon: SiGit, color: "#f97316" },
  { name: "Payments / Stripe", icon: SiContactlesspayment, color: "#a855f7" },
  { name: "App Store", icon: SiAppstore, color: "#60a5fa" },
  { name: "Google Play", icon: SiGoogleplay, color: "#34d399" },
];

function Techstack() {
  return (
    <Row className="g-3 justify-content-center stack-grid-row">
      {TECH_ITEMS.map((item, idx) => {
        const Icon = item.icon;
        return (
          <Col xs={6} sm={4} md={3} key={item.name}>
            <Reveal delay={idx * 45}>
              <div
                className="tech-tile"
                style={{ "--tile-accent": item.color }}
              >
                <div className="tech-tile-icon">
                  <Icon />
                </div>
                <span className="tech-tile-label">{item.name}</span>
              </div>
            </Reveal>
          </Col>
        );
      })}
    </Row>
  );
}

export default Techstack;
