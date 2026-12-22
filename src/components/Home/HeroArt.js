import React from "react";

const Line = ({ n, children }) => (
  <div><i>{n}</i>{children}</div>
);

function HeroArt() {
  return (
    <div className="art" aria-hidden="true">
      <div className="art-code">
        <div className="art-bar"><b /><b /><b /><span>main.dart</span></div>
        <Line n="1"><em>class</em> <u>MyApp</u> <em>extends</em> <u>StatelessWidget</u> {"{"}</Line>
        <Line n="2">{"  "}<s>@override</s></Line>
        <Line n="3">{"  "}<u>Widget</u> build(context) {"{"}</Line>
        <Line n="4">{"    "}<em>return</em> <u>MaterialApp</u>(</Line>
        <Line n="5">{"      "}title: <q>Great apps</q>,</Line>
        <Line n="6">{"      "}home: <u>HomeScreen</u>(),</Line>
        <Line n="7">{"    "});</Line>
        <Line n="8">{"  }"}</Line>
        <Line n="9">{"}"}</Line>
      </div>
      <div className="art-phone">
        <div className="art-notch" />
        <div className="art-hello">Today<small>3 rides nearby</small></div>
        <div className="art-map">
          <svg viewBox="0 0 180 120">
            <path d="M0 30H180M0 85H180M40 0V120M130 0V120" stroke="#fff" strokeWidth="9" fill="none" />
            <path d="M40 100V85H130V30H150" stroke="#2347d9" strokeWidth="4" fill="none" strokeLinecap="round" />
            <circle cx="40" cy="100" r="7" fill="#101b2d" />
            <circle cx="150" cy="30" r="8" fill="#ff6b4a" />
          </svg>
        </div>
        <div className="art-row"><b /><span /></div>
        <div className="art-row"><b /><span /></div>
        <div className="art-btn">Book now</div>
      </div>
      <div className="art-chip art-chip-a">✓ Build successful</div>
      <div className="art-chip art-chip-b">⚡ Hot reload</div>
    </div>
  );
}

export default HeroArt;
