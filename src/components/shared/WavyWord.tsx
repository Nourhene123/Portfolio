import type { ReactNode } from "react";
import { motion } from "framer-motion";

/** The accented word of a section title, with the hand-drawn line under it. */
const WavyWord = ({ children }: { children: ReactNode }) => (
  <span className="relative inline-block" style={{ color: "#8C4555" }}>
    {children}
    <svg
      aria-hidden="true"
      className="absolute -bottom-2 left-0 w-full h-3.5"
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M0,8 Q50,0 100,8 T200,8"
        fill="none"
        stroke="#8C4555"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.6 }}
      />
    </svg>
  </span>
);

export default WavyWord;
