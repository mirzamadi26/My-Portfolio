import React, { useEffect, useState } from "react";

/**
 * Renders a top reading-progress bar and a subtle desktop cursor ambient glow.
 */
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [cursor, setCursor] = useState({ x: -500, y: -500, visible: false });

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      } else {
        setProgress(0);
      }
    };

    const handleMouseMove = (e) => {
      setCursor({ x: e.clientX, y: e.clientY, visible: true });
    };

    const handleMouseLeave = () => {
      setCursor((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div
          className="scroll-progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div
        className={`cursor-spotlight ${cursor.visible ? "active" : ""}`}
        aria-hidden="true"
        style={{
          transform: `translate3d(${cursor.x - 260}px, ${cursor.y - 260}px, 0)`,
        }}
      />
    </>
  );
}

export default ScrollProgress;

