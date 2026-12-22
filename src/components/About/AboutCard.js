import React from "react";
import { FiMapPin, FiBriefcase, FiAward } from "react-icons/fi";

function AboutCard() {
  return (
    <div className="glass-panel about-editorial-card">
      <div className="about-meta-pills">
        <span className="meta-pill">
          <FiMapPin /> Punjab, Pakistan
        </span>
        <span className="meta-pill">
          <FiBriefcase /> Flutter Developer
        </span>
        <span className="meta-pill">
          <FiAward /> BS Software Engineering
        </span>
      </div>

      <p className="about-story-text">
        Hi everyone, I am <span className="text-highlight">Muhammad Hammad</span>{" "}
        from <span className="text-highlight">Punjab, Pakistan</span>. I am a
        passionate Flutter Developer with 4+ years of hands-on experience
        designing, developing, and shipping high-quality, production-ready
        mobile applications.
      </p>

      <p className="about-story-text">
        I build cross-platform mobile experiences for both{" "}
        <span className="text-highlight">Android and iOS</span> using Flutter,
        Dart, Firebase, Supabase, REST APIs, payment gateway integrations, and
        real-time technologies. I enjoy transforming complex ideas into
        scalable, user-friendly, and reliable digital products while continuously
        exploring modern technologies and development practices.
      </p>

      <blockquote className="about-quote-box">
        “Strive to build things that make a difference!”
        <footer>— Muhammad Hammad</footer>
      </blockquote>
    </div>
  );
}

export default AboutCard;
