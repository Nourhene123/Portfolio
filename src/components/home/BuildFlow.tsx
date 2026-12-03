import { motion, useReducedMotion } from "framer-motion";

/* Boxes of the flow, top to bottom, in the SVG's own 360 × 340 coordinates. */
const STEPS = [
  { y: 4, label: "Start from scratch" },
  { y: 76, label: "Build the website" },
  { y: 148, label: "Build AI agents" },
  { y: 220, label: "Deploy on AWS" },
  { y: 292, label: "Live for users", filled: true },
];

/* Down the flow, once round the loop for a new feature, then live. */
const ROUTE = "M135 24 V240 H258 V96 H135 V312";

/** What the author builds, from an empty project to a deployment on AWS. */
const BuildFlow = () => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.figure
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="build-flow"
    >
      

      <svg viewBox="0 0 360 340" role="img" aria-labelledby="build-flow-desc">
        <desc id="build-flow-desc">
          Starting from scratch, I build the website and its AI agents, then deploy on AWS so it is live for users. A
          new feature goes through the build again.
        </desc>

        <defs>
          <marker id="build-flow-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="#8C4555" />
          </marker>
        </defs>

        <g className="build-flow-lines">
          {[44, 116, 188, 260].map((y) => (
            <path key={y} d={`M135 ${y} V${y + 31}`} markerEnd="url(#build-flow-arrow)" />
          ))}
        </g>
        <path className="build-flow-loop" d="M232 240 H258 V96 H234" markerEnd="url(#build-flow-arrow)" />

        <text className="build-flow-note" x="296" y="152">
          New
        </text>
        <text className="build-flow-note" x="296" y="168">
          feature?
        </text>
        <text className="build-flow-note" x="296" y="184">
          Build again
        </text>

        {!reducedMotion && (
          <circle className="build-flow-dot" r="6">
            <animateMotion dur="9s" repeatCount="indefinite" path={ROUTE} />
          </circle>
        )}

        {STEPS.map(({ y, label, filled }) => (
          <g key={label} className={filled ? "build-flow-node build-flow-node-filled" : "build-flow-node"}>
            <rect x="38" y={y} width="194" height="40" rx="12" />
            <text x="135" y={y + 25}>
              {label}
            </text>
          </g>
        ))}
      </svg>
    </motion.figure>
  );
};

export default BuildFlow;
