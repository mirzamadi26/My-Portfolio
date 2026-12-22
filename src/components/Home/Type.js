import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <div className="hero-typewriter-wrap">
      <span className="typewriter-prefix">$ role:</span>
      <Typewriter
        options={{
          strings: [
            "Senior Flutter Developer",
            "Cross-Platform Mobile Architect",
            "iOS & Android App Builder",
            "Freelance Product Engineer",
          ],
          autoStart: true,
          loop: true,
          deleteSpeed: 40,
          delay: 60,
        }}
      />
    </div>
  );
}

export default Type;
