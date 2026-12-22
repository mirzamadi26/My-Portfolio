
import React, { useState, useEffect, useCallback } from "react";
import { Card, Modal } from "react-bootstrap";
import { BsGithub, BsImages, BsZoomIn } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";
import { SiGoogleplay, SiAppstore } from "react-icons/si";
import { FiLink, FiChevronLeft, FiChevronRight } from "react-icons/fi";

function ProjectCards({
  imgPath = [],
  title,
  description,
  category,
  tags = [],
  ghLink,
  demoLink,
  googlePlayLink,
  appStoreLink,
  link,
}) {
  const [showModal, setShowModal] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mousePos, setMousePos] = useState({
    x: 0,
    y: 0,
    hovering: false,
  });

  const hasMultipleImages = imgPath.length > 1;
  const hasImages = imgPath.length > 0;

  const handleImageClick = () => {
    if (!hasImages) return;
    setCurrentImageIndex(0);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  const handleNextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % imgPath.length);
  }, [imgPath.length]);

  const handlePrevImage = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? imgPath.length - 1 : prev - 1
    );
  }, [imgPath.length]);

  useEffect(() => {
    if (!showModal || !hasMultipleImages) return;

    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        handleNextImage();
      } else if (e.key === "ArrowLeft") {
        handlePrevImage();
      } else if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showModal, hasMultipleImages, handleNextImage, handlePrevImage]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({
      ...prev,
      hovering: false,
    }));
  };

  const isPublicStore = Boolean(googlePlayLink || appStoreLink);

  return (
    <>
      <Card
        className="custom-project-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          "--mx": `${mousePos.x}px`,
          "--my": `${mousePos.y}px`,
          "--spotlight-opacity": mousePos.hovering ? 1 : 0,
        }}
      >
        <div className="card-spotlight-layer" aria-hidden="true" />

        {/* Project Image */}
        {hasImages && (
          <div
            className="card-img-container"
            onClick={handleImageClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleImageClick();
              }
            }}
          >
            <Card.Img
              variant="top"
              src={imgPath[0]}
              alt={title}
              className="project-main-image"
              loading="lazy"
            />

            <div className="card-img-overlay-bar">
              {hasMultipleImages && (
                <span className="image-count-badge">
                  <BsImages /> {imgPath.length} Screens
                </span>
              )}
            </div>

            <div className="card-hover-inspect">
              <span className="inspect-pill">
                <BsZoomIn /> View Showcase
              </span>
            </div>
          </div>
        )}

        {/* Project Card Content */}
        <Card.Body className="project-card-body">
          {category && <div className="project-kicker">{category}</div>}
          <div className="project-title-row">
            <Card.Title className="project-title-name">
              {title}
            </Card.Title>

            <span
              className={`availability-dot-badge ${isPublicStore ? "live" : "private"
                }`}
              title={
                isPublicStore
                  ? "Live on App / Play Store"
                  : "Client / Private App"
              }
            >
              <span className="dot" />
              {isPublicStore ? "Live" : "Client App"}
            </span>
          </div>

          {/* Description */}
          <Card.Text className="project-description-text">
            {description}
          </Card.Text>

          {/* Technology Tags */}
          {tags.length > 0 && (
            <div className="project-tags-row">
              {tags.map((tag) => (
                <span className="project-tech-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Project Links */}
          <div className="project-button-group">
            {ghLink && (
              <a
                href={ghLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button gh-button"
              >
                <BsGithub />
                <span>GitHub</span>
              </a>
            )}

            {demoLink && !googlePlayLink && !appStoreLink && (
              <a
                href={demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button demo-button"
              >
                <CgWebsite />
                <span>Demo</span>
              </a>
            )}

            {googlePlayLink && (
              <a
                href={googlePlayLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button playstore-button"
              >
                <SiGoogleplay />
                <span>Play Store</span>
              </a>
            )}

            {appStoreLink && (
              <a
                href={appStoreLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-button appstore-button"
              >
                <SiAppstore />
                <span>App Store</span>
              </a>
            )}

            {link &&
              !ghLink &&
              !demoLink &&
              !googlePlayLink &&
              !appStoreLink && (
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-button link-button"
                >
                  <FiLink />
                  <span>Visit</span>
                </a>
              )}

            {!isPublicStore &&
              !ghLink &&
              !demoLink &&
              !link &&
              hasImages && (
                <button
                  type="button"
                  onClick={handleImageClick}
                  className="project-button inspect-action-button"
                >
                  <BsZoomIn />
                  <span>Inspect UI</span>
                </button>
              )}
          </div>
        </Card.Body>
      </Card>

      {/* Image Showcase Modal */}
      <Modal
        show={showModal}
        onHide={handleClose}
        centered
        dialogClassName="custom-modal-dialog"
      >
        <Modal.Header
          closeButton
          className="modal-custom-header"
        >
          <Modal.Title className="modal-title-flex">
            <span>{title}</span>

            <span className="modal-counter-pill">
              {currentImageIndex + 1} / {imgPath.length}
            </span>
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="modal-custom-body">
          <div className="modal-stage">
            <img
              src={imgPath[currentImageIndex]}
              alt={`${title} screen ${currentImageIndex + 1}`}
              className="modal-image-content"
            />

            {hasMultipleImages && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImage}
                  className="modal-nav-button prev-button"
                  aria-label="Previous screenshot"
                >
                  <FiChevronLeft />
                </button>

                <button
                  type="button"
                  onClick={handleNextImage}
                  className="modal-nav-button next-button"
                  aria-label="Next screenshot"
                >
                  <FiChevronRight />
                </button>
              </>
            )}
          </div>

          {/* Image Thumbnails */}
          {hasMultipleImages && (
            <div className="modal-thumbnails">
              {imgPath.map((src, index) => (
                <button
                  type="button"
                  key={`${title}-thumb-${index}`}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`modal-thumb-btn ${index === currentImageIndex ? "active" : ""
                    }`}
                >
                  <img
                    src={src}
                    alt={`Thumbnail ${index + 1}`}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Modal Footer */}
          <div className="modal-footer-info">
            <p className="modal-description">
              {description}
            </p>

            {(googlePlayLink || appStoreLink) && (
              <div className="modal-store-links">
                {googlePlayLink && (
                  <a
                    href={googlePlayLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-button playstore-button"
                  >
                    <SiGoogleplay />
                    <span>Google Play</span>
                  </a>
                )}

                {appStoreLink && (
                  <a
                    href={appStoreLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-button appstore-button"
                  >
                    <SiAppstore />
                    <span>App Store</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ProjectCards;
