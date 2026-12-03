import { useEffect } from "react";
import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";
import type { IconType } from "react-icons";

interface DetailModalProps {
  icon: IconType;
  title: string;
  color: string;
  text: string;
  tag?: string;
  number?: string;
  onClose: () => void;
}

/** Detail pop-up, with the same animation as the Featured Projects details. */
const DetailModal = ({ icon: Icon, title, color, text, tag, number, onClose }: DetailModalProps) => {

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 backdrop-blur-md"
        style={{ backgroundColor: "rgba(44, 42, 53, 0.7)" }}
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 100, rotateX: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 100, rotateX: 10 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], type: "spring", stiffness: 200, damping: 25 }}
        className="relative rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        style={{ backgroundColor: "#ffffff", border: `1px solid ${color}33` }}
      >
        <div className="absolute top-0 left-0 right-0 h-2" style={{ background: color }} />

        <motion.button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full"
          style={{ backgroundColor: `${color}14`, color }}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Close"
          autoFocus
        >
          <FaTimes className="w-5 h-5" />
        </motion.button>

        <div className="p-8 pt-10">
          <div className="flex items-center gap-4 mb-5">
            <span
              className="w-16 h-16 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${color}1f`, color }}
            >
              <Icon className="w-7 h-7" />
            </span>
            {number && (
              <span aria-hidden="true" className="text-4xl font-bold" style={{ color: `${color}59` }}>
                {number}
              </span>
            )}
          </div>

          <h3 className="text-2xl font-bold mb-3" style={{ color: "#2C2A35" }}>
            {title}
          </h3>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-base leading-relaxed"
            style={{ color: "#65635a" }}
          >
            {text}
          </motion.p>

          {tag && (
            <span
              className="inline-block mt-5 px-3 py-1 text-sm font-medium rounded-full"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                color: "#2C2A35",
                border: `1px solid ${color}2e`,
              }}
            >
              {tag}
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default DetailModal;
