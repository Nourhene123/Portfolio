import { motion } from "framer-motion";
import { HiDownload } from "react-icons/hi";
import { IoLogoGithub } from "react-icons/io";
import { FaCode, FaHandPeace, FaLinkedin } from "react-icons/fa";
import { RiSendPlaneFill } from "react-icons/ri";
import cv from "../../assets/pdf/Ferchichi-Nourhene-Cv.pdf";
import BuildFlow from "./BuildFlow";
import "./Home.css";

const socialLinks = [
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/nourhene-ferchichi/", label: "LinkedIn" },
  { icon: IoLogoGithub, href: "https://github.com/Nourhene123", label: "GitHub" },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5 },
});

const Home = () => (
  <div id="home" className="home-container">
    <div className="home-content">
      <motion.div {...fadeUp(0.1)}>
        <p className="home-welcome-badge">
          <FaHandPeace className="w-4 h-4" aria-hidden="true" />
          Available for Software &amp; AI roles
        </p>

        <h1 className="home-title">
          Hey, I'm <span className="home-title-highlight">Nourhene Ferchichi</span>
        </h1>

        <p className="home-role">
          <FaCode className="w-5 h-5" aria-hidden="true" />
          Junior Software &amp; AI Engineer
        </p>

        <p className="home-bio">
          Fresh graduate from <strong className="home-bio-primary">TEK-UP University</strong>, focused on{" "}
          <strong className="home-bio-accent">multi-agent systems</strong> and{" "}
          <strong className="home-bio-accent">agentic workflows</strong>.
        </p>

        <div className="home-actions">
          <a href={cv} download="Ferchichi-Nourhene-Cv.pdf" className="home-btn home-btn-primary">
            <HiDownload className="w-5 h-5" />
            Download Resume
          </a>
          <a href="#contact" className="home-btn home-btn-secondary">
            <RiSendPlaneFill className="w-5 h-5" />
            Get in Touch
          </a>
        </div>

        <div className="home-social">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="home-social-link"
              aria-label={label}
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </motion.div>

      <BuildFlow />
    </div>

    <a href="#about" className="home-scroll">
      <span className="home-scroll-mouse" aria-hidden="true">
        <span className="home-scroll-wheel" />
      </span>
      Scroll
    </a>
  </div>
);

export default Home;
