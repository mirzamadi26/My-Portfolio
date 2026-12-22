import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import Particle from "../Particle";
import pdf from "../../Assets/Muhammad Hammad CV.pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import Reveal from "../Reveal";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getScale = () => {
    if (width > 1200) return 1.55;
    if (width > 992) return 1.3;
    if (width > 768) return 1.05;
    if (width > 520) return 0.72;
    return 0.54;
  };

  return (
    <Container fluid className="resume-section page-section">
      <Particle />
      <Container>
        <Reveal>
          <div className="page-header-center">
            <span className="section-eyebrow">CURRICULUM VITAE</span>
            <h1 className="page-hero-title">
              My <span className="gradient-text">Resume</span>
            </h1>
            <p className="page-hero-subtitle">
              4+ years of production Flutter engineering, B2B platforms, and
              cross-platform App Store &amp; Play Store launches.
            </p>

            <div className="resume-actions-top">
              <a
                href={pdf}
                target="_blank"
                rel="noopener noreferrer"
                download="Muhammad_Hammad_CV.pdf"
                className="btn-brand-primary"
              >
                <AiOutlineDownload />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="resume-pages-stack">
            <div className="resume-page-frame">
              <span className="resume-page-tag">Page 1 of 2</span>
              <Document
                file={pdf}
                loading={<div className="resume-loading">Loading resume page 1…</div>}
                className="d-flex justify-content-center"
              >
                <Page pageNumber={1} scale={getScale()} renderTextLayer={false} />
              </Document>
            </div>

            <div className="resume-page-frame">
              <span className="resume-page-tag">Page 2 of 2</span>
              <Document
                file={pdf}
                loading={<div className="resume-loading">Loading resume page 2…</div>}
                className="d-flex justify-content-center"
              >
                <Page pageNumber={2} scale={getScale()} renderTextLayer={false} />
              </Document>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="resume-actions-bottom">
            <a
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
              download="Muhammad_Hammad_CV.pdf"
              className="btn-brand-primary"
            >
              <AiOutlineDownload />
              <span>Download Full CV</span>
            </a>
          </div>
        </Reveal>
      </Container>
    </Container>
  );
}

export default ResumeNew;
