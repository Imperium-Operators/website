import type { ReactNode } from "react";

function Figure({ caption, children, className = "" }: {
  caption?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={"figure " + className}>
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function project(u: number, v: number) {
  const ridge = Math.sin(u * 2.65 - v * 1.7) * Math.exp(-v * v * 1.6);
  const fold = Math.cos(v * 3.1 + u * 1.25) * Math.sin(u * 2.1 + 0.9);
  return [311 + u * 208 + v * 76, 211 + v * 82 - u * 46 - 50 * ridge - 30 * fold];
}

function contour(sample: (t: number) => number[]) {
  return Array.from({ length: 61 }, (_, i) => sample(i / 30 - 1)
    .map((coordinate) => coordinate.toFixed(1)).join(",")).join(" ");
}

const grid = Array.from({ length: 21 }, (_, i) => i / 10 - 1);
const trajectory = contour((u) => project(u, 0.16 * Math.sin(u * 3)));
const origin = project(-1, 0.16 * Math.sin(-3));
const decision = project(0, 0);
const action = project(1, 0.16 * Math.sin(3));

export function DecisionField() {
  return (
    <Figure className="decision-field">
      <svg viewBox="0 0 622 390" role="img" aria-label="A highlighted trajectory crosses a folded field of alternatives, passing from intent through judgment to action.">
        <defs>
          <pattern id="field-dots" x="7" y="8" width="15" height="15" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill="#a6af9f" opacity=".54" />
          </pattern>
        </defs>
        <rect x="23" y="23" width="576" height="344" fill="url(#field-dots)" />
        <path d="M35 23H23v12m564-12h12v12M23 355v12h12m564-12v12h-12" fill="none" stroke="#8a9785" />
        <g fill="none" stroke="#728d73" strokeWidth=".85">
          {grid.map((v) => <polyline key={v} points={contour((u) => project(u, v))} opacity=".76" />)}
          {grid.map((u) => <polyline key={u} points={contour((v) => project(u, v))} opacity=".50" />)}
        </g>
        <polyline points={trajectory} fill="none" stroke="#efefe3" strokeWidth="5" />
        <polyline points={trajectory} fill="none" stroke="#2e563b" strokeWidth="2.5" />
        <g fill="none" stroke="#536855" strokeDasharray="3 3">
          <path d={`M${origin.join(" ")}H72v46`} />
          <path d={`M${decision.join(" ")}V95`} />
          <path d={`M${action.join(" ")}h45v-50`} />
        </g>
        <g fill="#294c35" stroke="#f2f0e6" strokeWidth="2">
          {[origin, decision, action].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5.5" />)}
        </g>
        <g fill="#354e3b" className="svg-type">
          <text x="46" y={origin[1] + 63}>INTENT</text>
          <text x={decision[0]} y="83" textAnchor="middle">JUDGMENT</text>
          <text x={action[0] + 45} y={action[1] - 62} textAnchor="middle">ACTION</text>
        </g>
      </svg>
    </Figure>
  );
}

const steps = ["Intent", "Diagnosis", "Problem formulation", "Strategic alternatives", "Tactical reasoning", "Action", "Evaluation", "Revision"];
const stepPositions = [96, 246, 396, 546];

export function IntelligenceLoop() {
  return (
    <Figure caption="Revision informs the next decision." className="loop-figure">
      <svg className="loop-diagram" viewBox="0 0 642 184" aria-hidden="true">
        <g fill="none" stroke="#65816a" strokeWidth="1.4">
          <rect x="56" y="63" width="530" height="54" rx="27" />
          <path d="m314 58 6 5-6 5m12 44-6 5 6 5m255-29 5 6 5-6m-540-6 5-6 5 6" />
        </g>
        {steps.map((step, index) => {
          const top = index < 4;
          const x = stepPositions[top ? index : 7 - index];
          return (
            <g key={step} fill="#2e5238" textAnchor="middle">
              <circle cx={x} cy={top ? 63 : 117} r="4" stroke="#e7ebdf" />
              <text className="loop-numbers" x={x} y={top ? 22 : 145}>{String(index + 1).padStart(2, "0")}</text>
              <text className="loop-labels" x={x} y={top ? 43 : 166}>{step}</text>
            </g>
          );
        })}
      </svg>
      <ol className="loop" role="list">
        {steps.map((step, index) => <li key={step}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{step}</li>)}
      </ol>
    </Figure>
  );
}

export function Continuity() {
  return (
    <Figure caption="Understanding can carry across projects." className="continuity">
      <svg viewBox="0 0 590 248" role="img" aria-label="A continuous line representing the individual passes underneath three overlapping research, building, and community projects.">
        <path d="M38 173h509m-8-7 8 7-8 7" fill="none" stroke="currentColor" strokeWidth="2" />
        <g fill="none" stroke="currentColor" strokeDasharray="4 5" opacity=".65">
          <path d="M112 76v97M293 116v57M463 57v116" />
        </g>
        <g fill="currentColor">
          <circle cx="112" cy="173" r="5" /><circle cx="293" cy="173" r="5" /><circle cx="463" cy="173" r="5" />
        </g>
        <g strokeLinecap="round" strokeWidth="5">
          <path d="M39 77h147" stroke="#adc1a7" />
          <path d="M159 116h228" stroke="#d7d2a7" />
          <path d="M345 57h188" stroke="#adc1a7" />
        </g>
        <g fill="currentColor" className="svg-type">
          <text x="38" y="59">RESEARCH</text><text x="159" y="101">BUILDING</text>
          <text x="345" y="41">COMMUNITY</text><text x="38" y="210">THE INDIVIDUAL</text>
          <text x="547" y="210" textAnchor="end">TIME</text>
        </g>
      </svg>
    </Figure>
  );
}
