import { motion } from "framer-motion";
import { FaBriefcase, FaCalendarAlt, FaCode} from "react-icons/fa";

interface StatItemProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  color: string;
  delay: number;
}

const StatItem = ({ icon, value, label, color, delay }: StatItemProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.9 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5, type: "spring", stiffness: 100 }}
    className="relative group"
  >
    <div 
      className="relative p-4 rounded-xl overflow-hidden transition-all duration-300"
      style={{ 
        background: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(140, 69, 85, 0.1)"
      }}
    >
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"
        style={{ 
          background: `radial-gradient(circle at center, ${color}15 0%, transparent 70%)`
        }}
      />
      
      <div className="relative z-10 flex items-center gap-3">
        <motion.div 
          className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center"
          style={{ 
            background: `linear-gradient(135deg, ${color}20 0%, ${color}10 100%)`,
            border: `1px solid ${color}30`
          }}
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
        >
          <span style={{ color }}>{icon}</span>
        </motion.div>
        
        <div>
        <motion.span 
          className="text-2xl font-bold block"
          style={{ color: "#2C2A35" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.2, duration: 0.5 }}
        >
          {value}
        </motion.span>
        
        <span className="text-xs font-medium" style={{ color: "#65635a" }}>
          {label}
        </span>
        </div>
      </div>
    </div>
  </motion.div>
);

export const CareerStats = () => {
  const stats = [
    {
      icon: <FaBriefcase size={20} />,
      value: "3",
      label: "Internships",
      color: "#8C4555",
      delay: 0.1
    },
    {
      icon: <FaCalendarAlt size={20} />,
      value: "12+",
      label: "Months Experience",
      color: "#B58169",
      delay: 0.2
    },
    {
      icon: <FaCode size={20} />,
      value: "25+",
      label: "Technologies",
      color: "#8C4555",
      delay: 0.3
    },
    
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 max-w-3xl mx-auto">
      {stats.map((stat, index) => (
        <StatItem key={index} {...stat} />
      ))}
    </div>
  );
};

export default CareerStats;
