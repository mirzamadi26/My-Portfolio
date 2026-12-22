import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiVisualstudiocode,
  SiPostman,
  SiSlack,
  SiMacos,
  SiAndroidstudio,
  SiFirebase,
  SiFigma,
  SiGithub,
} from "react-icons/si";
import Reveal from "../Reveal";

const TOOL_ITEMS = [
  { name: "macOS", icon: SiMacos, color: "#101b2d" },
  { name: "VS Code", icon: SiVisualstudiocode, color: "#38bdf8" },
  { name: "Android Studio", icon: SiAndroidstudio, color: "#34d399" },
  { name: "Firebase Console", icon: SiFirebase, color: "#fbbf24" },
  { name: "Figma", icon: SiFigma, color: "#f472b6" },
  { name: "GitHub", icon: SiGithub, color: "#101b2d" },
  { name: "Postman", icon: SiPostman, color: "#fb923c" },
  { name: "Slack", icon: SiSlack, color: "#e879f9" },
];

function Toolstack() {
  return (
    <Row className="g-3 justify-content-center stack-grid-row">
      {TOOL_ITEMS.map((item, idx) => {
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

export default Toolstack;
