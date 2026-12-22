import React from "react";

function Pre({ load }) {
  return (
    <div id={load ? "preloader" : "preloader-none"} aria-hidden={!load}>
      <div className="preloader-core">
        <div className="preloader-ring" />
        <div className="preloader-ring preloader-ring-secondary" />
        <span className="preloader-monogram">MH</span>
      </div>
      <p className="preloader-caption">CRAFTING MOBILE EXPERIENCES</p>
    </div>
  );
}

export default Pre;
