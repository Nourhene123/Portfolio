import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaBolt, FaCode, FaFire, FaHeart, FaPuzzlePiece, FaRocket, FaUsers } from "react-icons/fa";
import type { IconType } from "react-icons";
import profilePic from "../../assets/images/profilePic.png";
import { useCounter } from "../../hooks/useCounter";
import DetailModal from "../shared/DetailModal";
import WavyWord from "../shared/WavyWord";

interface Branch {
  icon: IconType;
  title: string;
  color: string;
  text: string;
}

/* The first three sit left of the photo, the last three right of it. */
const BRANCHES: Branch[] = [
  {
    icon: FaRocket,
    title: "Ownership",
    color: "#8C4555",
    text: "I take an AI feature from a rough idea to running in production, on my own.",
  },
  {
    icon: FaPuzzlePiece,
    title: "What I add",
    color: "#B58169",
    text: "For a startup that's one hire who closes the loop; for a bigger team, someone who fills the gaps between people.",
  },
  {
    icon: FaBolt,
    title: "Delivery",
    color: "#8C4555",
    text: "I've shipped to production, not just to a demo, and I move fast without needing much hand-holding.",
  },
  {
    icon: FaHeart,
    title: "Empathy",
    color: "#B58169",
    text: "I bring real energy to a team. I lead with empathy as much as logic.",
  },
  {
    icon: FaUsers,
    title: "Team spirit",
    color: "#8C4555",
    text: "I listen, I read what people actually need, and I lift teammates up when they're stuck. I thrive across different backgrounds and cultures.",
  },
  {
    icon: FaFire,
    title: "Drive",
    color: "#B58169",
    text: "Once I commit to a goal I'll work night after night until it's done right.",
  },
];

const STATS = [
  { number: 6, suffix: "+", label: "Projects Completed", icon: FaRocket },
  { number: 3, suffix: "", label: "Internships", icon: FaCode },
  { number: 20, suffix: "", label: "Team Members Led", icon: FaUsers },
];

/* Where each branch sits on large screens, around the photo in the middle column. */
const PLACEMENT = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-3 lg:row-start-3",
];

/* Branches in a 300 × 300 box: one third per column and per row.
   They start behind the photo and end level, just under the edge of their card. */
const LINKS = [
  "M150 150 C118 150 126 50 88 50",
  "M150 150 L88 150",
  "M150 150 C118 150 126 250 88 250",
  "M150 150 C182 150 174 50 212 50",
  "M150 150 L212 150",
  "M150 150 C182 150 174 250 212 250",
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const { count, ref } = useCounter(value, { duration: 2000, steps: 60 });
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.5 },
});

const About = () => {
  const [selected, setSelected] = useState<number | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div {...reveal()} className="text-center mb-12">
            <span
              className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4"
              style={{ backgroundColor: "rgba(140, 69, 85, 0.1)", color: "#8C4555" }}
            >
              Get To Know Me
            </span>

            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#2C2A35" }}>
              About <WavyWord>Me</WavyWord>
            </h2>

            <p className="text-lg max-w-2xl mx-auto" style={{ color: "#65635a" }}>
              Hey, I'm <strong style={{ color: "#8C4555" }}>Nourhene</strong> — a Junior Software &amp; AI Engineer. I build websites from scratch and deliver{" "}
              <strong style={{ color: "#8C4555" }}>multi-agent systems and RAG pipelines</strong> that hold up with real users.
            </p>
          </motion.div>

          <div className="relative grid grid-cols-1 gap-6 max-w-md mx-auto lg:max-w-none lg:grid-cols-3 lg:grid-rows-[repeat(3,1fr)] lg:gap-0">
            {/* Small screens: one trunk down from the photo; it shows between the cards. */}
            <span
              aria-hidden="true"
              className="lg:hidden absolute left-1/2 -translate-x-1/2 top-24 bottom-16 w-px"
              style={{ backgroundColor: "#8C4555" }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 300 300"
              preserveAspectRatio="none"
              className="hidden lg:block absolute inset-0 w-full h-full"
              fill="none"
            >
              {LINKS.map((d, idx) => (
                <path key={d} d={d} stroke={BRANCHES[idx].color} strokeWidth={2} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>

            <motion.div
              {...reveal()}
              className="relative flex justify-center items-center lg:col-start-2 lg:row-start-1 lg:row-span-3"
            >
              {/* The photo is transparent: the soft rose fill also hides where the branches begin. */}
              <img
                src={profilePic}
                alt="Nourhene Ferchichi"
                loading="lazy"
                className="w-48 h-48 lg:w-64 lg:h-64 rounded-full object-cover object-top"
                style={{ border: "2px solid #8C4555", background: "linear-gradient(180deg, #bf99a0, #cdb0ac)" }}
              />
            </motion.div>

            {BRANCHES.map(({ icon: Icon, title, color, text }, idx) => (
              <motion.div
                key={title}
                {...reveal((idx % 3) * 0.1)}
                className={`relative flex lg:py-2 ${idx < 3 ? "lg:pr-8" : "lg:pl-8"} ${PLACEMENT[idx]}`}
              >
                <div
                  className="relative w-full p-5 rounded-2xl"
                  style={{
                    /* The page colour, not transparent, so it hides the end of the branch. */
                    backgroundColor: "#f5f4f2",
                    border: `1px solid ${color}55`,
                  }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${color}1f`, color }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="text-base font-bold" style={{ color: "#2C2A35" }}>
                      {title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "#65635a" }}>
                    {text}
                  </p>

                  {/* Covers the whole card, so it opens by mouse or keyboard. */}
                  <button
                    type="button"
                    className="absolute inset-0 rounded-2xl cursor-pointer"
                    onClick={() => setSelected(idx)}
                    aria-label={`Read more: ${title}`}
                    aria-haspopup="dialog"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            {...reveal()}
            className="max-w-2xl mx-auto mt-10 text-center text-lg leading-relaxed"
            style={{ color: "#2C2A35" }}
          >
            In an era where AI writes the code, that mix — <strong style={{ color: "#8C4555" }}>ownership, drive, and
            knowing how to work with people</strong> — is what I'd want on my own team.
          </motion.p>

          <motion.div {...reveal()} className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mt-12">
            {STATS.map(({ number, suffix, label, icon: Icon }) => (
              <div
                key={label}
                className="p-4 rounded-xl text-center"
                style={{ backgroundColor: "#ffffff", border: "1px solid rgba(140, 69, 85, 0.1)" }}
              >
                <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: "#8C4555" }} />
                <div className="text-2xl font-bold mb-1" style={{ color: "#2C2A35" }}>
                  <Counter value={number} suffix={suffix} />
                </div>
                <div className="text-xs" style={{ color: "#65635a" }}>
                  {label}
                </div>
              </div>
            ))}
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 px-8 py-3 rounded-full font-semibold text-white"
              style={{ background: "#8C4555", border: "2px solid #8C4555" }}
            >
              <FaRocket className="w-4 h-4" />
              See My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-3 rounded-full font-semibold"
              style={{ border: "2px solid #8C4555", color: "#8C4555" }}
            >
              Let's Talk
            </a>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected !== null && <DetailModal {...BRANCHES[selected]} onClose={close} />}
      </AnimatePresence>
    </>
  );
};

export default About;
