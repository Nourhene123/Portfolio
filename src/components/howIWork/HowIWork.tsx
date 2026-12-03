import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaCode,
  FaDraftingCompass,
  FaFileAlt,
  FaRocket,
  FaRoute,
  FaSyncAlt,
  FaTasks,
  FaTools,
  FaVial,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import DetailModal from "../shared/DetailModal";
import WavyWord from "../shared/WavyWord";

interface Step {
  icon: IconType;
  title: string;
  color: string;
  text: string;
  tag?: string;
}

const STEPS: Step[] = [
  {
    icon: FaFileAlt,
    title: "Understand the requirements",
    color: "#8C4555",
    text: "I start from the requirements specification: the goals, the features and the constraints of the project.",
  },
  {
    icon: FaTasks,
    title: "Prepare backlog & tickets",
    color: "#B58169",
    text: "I break the requirements down into a product backlog and turn it into clear tickets.",
    tag: "Jira",
  },
  {
    icon: FaDraftingCompass,
    title: "Design",
    color: "#4A90A4",
    text: "When the project calls for it, I do the conception first: architecture, data model and diagrams. For AI features, I also design the agents, their tools and the RAG pipeline.",
    tag: "If needed",
  },
  {
    icon: FaTools,
    title: "Choose stack & environment",
    color: "#6B5B95",
    text: "I pick the technologies and set up the environment according to the project's requirements.",
  },
  {
    icon: FaCode,
    title: "Build from scratch",
    color: "#C67B3D",
    text: "I write the application from the ground up, ticket by ticket.",
  },
  {
    icon: FaVial,
    title: "Test",
    color: "#5E8B7E",
    text: "I apply tests to check that each feature does what the requirements ask. For AI features, I also evaluate the quality of the model's answers and correct it when it falls short.",
  },
  {
    icon: FaRocket,
    title: "Deploy",
    color: "#4A90A4",
    text: "I automate delivery with a CI/CD pipeline, containerize the application and deploy it to the cloud.",
  },
  {
    icon: FaSyncAlt,
    title: "Review each sprint",
    color: "#8C4555",
    text: "When working in Scrum, I review every sprint and carry what I learn into the next one.",
    tag: "Scrum",
  },
];

const stepNumber = (idx: number) => String(idx + 1).padStart(2, "0");

const HowIWork = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <section id="process" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4"
              style={{
                backgroundColor: "rgba(140, 69, 85, 0.1)",
                color: "#8C4555",
                border: "1px solid rgba(140, 69, 85, 0.2)",
              }}
            >
              <FaRoute className="w-3.5 h-3.5" />
              My Process
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#2C2A35" }}>
              How I <WavyWord>Work</WavyWord>
            </h2>

            <p className="text-lg max-w-xl mx-auto" style={{ color: "#65635a" }}>
              From the requirements specification to a tested product — the steps I follow on a project.
            </p>
          </motion.div>

          {/* Flex rather than grid, so a shorter last row stays centred. */}
          <ol className="flex flex-wrap justify-center gap-5">
            {STEPS.map(({ icon: Icon, title, color, text, tag }, idx) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 4) * 0.1, duration: 0.5 }}
                className="group relative overflow-hidden cursor-pointer w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)] rounded-2xl p-5 flex flex-col"
                style={{
                  background: `linear-gradient(135deg, ${color}16, ${color}05)`,
                  border: `1px solid ${color}33`,
                  boxShadow: `0 4px 20px ${color}12`,
                }}
              >
                <Icon
                  aria-hidden="true"
                  className="absolute -top-3 -right-3 w-24 h-24 opacity-[0.06] transition-opacity duration-500 group-hover:opacity-[0.1]"
                  style={{ color }}
                />

                <div className="relative flex items-center justify-between mb-4">
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${color}1f`, color }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${color}18`, color }}
                  >
                    {stepNumber(idx)}
                  </span>
                </div>

                <h3 className="text-base font-bold mb-2" style={{ color: "#2C2A35" }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#65635a" }}>
                  {text}
                </p>

                {tag && (
                  <div className="mt-auto pt-4">
                    <span
                      className="inline-block px-2.5 py-1 text-xs font-medium rounded-full"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.9)",
                        color: "#2C2A35",
                        border: `1px solid ${color}2e`,
                      }}
                    >
                      {tag}
                    </span>
                  </div>
                )}

                {/* Covers the whole card, so it opens by mouse or keyboard. */}
                <button
                  type="button"
                  className="absolute inset-0 rounded-2xl cursor-pointer"
                  onClick={() => setSelected(idx)}
                  aria-label={`Open step ${idx + 1}: ${title}`}
                  aria-haspopup="dialog"
                />
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <AnimatePresence>
        {selected !== null && (
          <DetailModal {...STEPS[selected]} number={stepNumber(selected)} onClose={close} />
        )}
      </AnimatePresence>
    </>
  );
};

export default HowIWork;
