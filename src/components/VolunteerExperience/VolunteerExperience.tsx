import { useState, useCallback, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaChevronDown,
  FaChevronUp,
  FaChevronLeft,
  FaChevronRight,
  FaTrophy,
  FaHandsHelping,
  FaUsers,
  FaStar,
  FaHeart,
  FaGlobe,
  FaLinkedin,
  FaImage,
  FaAward,
  FaExpand,
} from "react-icons/fa";
import PhotoLightbox from "./PhotoLightbox";
import WavyWord from "../shared/WavyWord";

interface VolunteerExperience {
  id: string;
  title: string;
  organization: string;
  date: string;
  short: string;
  description: string;
  details: string[];
  technologies: string[];
  link?: string;
  metrics: string[];
  color: string;
  icon: string;
  photos?: string[];
  certificates?: { name: string; image: string }[];
}

const VolunteerStats = ({ experiences }: { experiences: VolunteerExperience[] }) => {
  const totalEvents = experiences.length;
  const totalMetrics = experiences.reduce((acc, exp) => acc + exp.metrics.length, 0);
  
  const stats = [
    { 
      icon: <FaHandsHelping size={20} />, 
      value: totalEvents.toString(), 
      label: "Roles",
      color: "#8C4555"
    },
    { 
      icon: <FaUsers size={20} />, 
      value: "100+", 
      label: "People Impacted",
      color: "#4A90A4"
    },
    { 
      icon: <FaTrophy size={20} />, 
      value: totalMetrics.toString(), 
      label: "Achievements",
      color: "#6B5B95"
    },
    { 
      icon: <FaGlobe size={20} />, 
      value: "3+", 
      label: "Years Active",
      color: "#B58169"
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-3xl mx-auto">
      {stats.map((stat, idx) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
          className="relative group"
        >
          <div 
            className="relative p-4 rounded-xl overflow-hidden transition-all duration-300"
            style={{ 
              background: "rgba(255, 255, 255, 0.8)",
              backdropFilter: "blur(10px)",
              border: `1px solid ${stat.color}20`
            }}
          >
            <div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"
              style={{ 
                background: `radial-gradient(circle at center, ${stat.color}15 0%, transparent 70%)`
              }}
            />
            
            <div className="relative z-10 flex items-center gap-3">
              <motion.div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ 
                  background: `${stat.color}15`,
                  border: `1px solid ${stat.color}30`
                }}
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <span style={{ color: stat.color }}>{stat.icon}</span>
              </motion.div>
              
              <div>
                <motion.span 
                  className="text-2xl font-bold block"
                  style={{ color: "#2C2A35" }}
                >
                  {stat.value}
                </motion.span>
                <span className="text-xs font-medium whitespace-nowrap" style={{ color: "#65635a" }}>
                  {stat.label}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};



const isVideo = (path: string) => /\.(mp4|webm|mov|avi)$/i.test(path);

const MediaItem = ({
  src,
  alt,
  isVideoFile,
  dragProps,
}: {
  src: string;
  alt: string;
  isVideoFile: boolean;
  dragProps: object;
}) => {
  if (isVideoFile) {
    return (
      <motion.video
        key={src}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover cursor-grab active:cursor-grabbing"
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -300, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        {...dragProps}
      />
    );
  }
  return (
    <motion.img
      key={src}
      src={src}
      alt={alt}
      loading="lazy"
      className="absolute inset-0 w-full h-full object-cover cursor-grab active:cursor-grabbing"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      {...dragProps}
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = "none";
      }}
    />
  );
};

const PhotoCarousel = ({
  photos,
  captions,
  color,
  label,
  icon,
  cover = false,
}: {
  photos: string[];
  captions?: string[];
  color: string;
  label: string;
  icon: "photo" | "certificate";
  /** Full-width header image at the top of a card: no title row or frame. */
  cover?: boolean;
}) => {
  const [current, setCurrent] = useState(0);
  const [isViewerOpen, setViewerOpen] = useState(false);
  const total = photos.length;

  const paginate = useCallback(
    (dir: number) => setCurrent((prev) => (prev + dir + total) % total),
    [total],
  );
  const closeViewer = useCallback(() => setViewerOpen(false), []);

  const swipeConfidenceThreshold = 50;
  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const swipe = Math.abs(info.offset.x) * info.velocity.x;
    if (swipe < -swipeConfidenceThreshold) paginate(1);
    else if (swipe > swipeConfidenceThreshold) paginate(-1);
  };

  const dragProps = {
    drag: "x" as const,
    dragConstraints: { left: 0, right: 0 },
    dragElastic: 0.7,
    onDragEnd: handleDragEnd,
    onTap: () => setViewerOpen(true),
  };

  return (
    <motion.div
      className={cover ? "relative z-10" : "mb-4 pb-4"}
      style={cover ? undefined : { borderBottom: `1px solid ${color}12` }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      {!cover && (
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon === "photo" ? (
            <FaImage className="w-4 h-4" style={{ color }} />
          ) : (
            <FaAward className="w-4 h-4" style={{ color }} />
          )}
          <span className="text-xs font-semibold" style={{ color }}>
            {label} ({total})
          </span>
        </div>
        {total > 1 && (
          <span className="text-[10px] font-medium" style={{ color: "#65635a" }}>
            {current + 1} / {total}
          </span>
        )}
      </div>
      )}

      <div
        className={cover ? "relative overflow-hidden" : "relative overflow-hidden rounded-xl"}
        style={cover ? undefined : { border: `1px solid ${color}20` }}
      >
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-black/5">
          <AnimatePresence initial={false} mode="popLayout">
            <MediaItem
              src={photos[current]}
              alt={captions?.[current] ?? `${label} ${current + 1}`}
              isVideoFile={isVideo(photos[current])}
              dragProps={dragProps}
            />
          </AnimatePresence>

          {/* Caption overlay */}
          {captions?.[current] && (
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent pointer-events-none">
              <span className="text-xs font-medium text-white">{captions[current]}</span>
            </div>
          )}

          <button
            onClick={(e) => { e.stopPropagation(); setViewerOpen(true); }}
            className="absolute right-2 top-3 w-8 h-8 rounded-full flex items-center justify-center bg-white/80 backdrop-blur-sm shadow-md transition-transform hover:scale-110"
            style={{ color }}
            aria-label={`View ${label.toLowerCase()} full screen`}
          >
            <FaExpand className="w-3 h-3" />
          </button>

          {/* Navigation arrows */}
          {total > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); paginate(-1); }}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center bg-white/80 backdrop-blur-sm shadow-md transition-transform hover:scale-110"
                style={{ color }}
                aria-label="Previous photo"
              >
                <FaChevronLeft className="w-3 h-3" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); paginate(1); }}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center bg-white/80 backdrop-blur-sm shadow-md transition-transform hover:scale-110"
                style={{ color }}
                aria-label="Next photo"
              >
                <FaChevronRight className="w-3 h-3" />
              </button>
            </>
          )}
        </div>

        {/* Dots */}
        {total > 1 && (
          <div
            className={
              cover
                ? "absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 px-2.5 py-1.5 rounded-full bg-white/80 backdrop-blur-sm"
                : "flex justify-center gap-1.5 py-2 bg-white/50"
            }
          >
            {photos.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => { e.stopPropagation(); setCurrent(idx); }}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: idx === current ? color : `${color}30`,
                  transform: idx === current ? "scale(1.3)" : "scale(1)",
                }}
                aria-label={`Go to ${label.toLowerCase()} ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {isViewerOpen && (
        <PhotoLightbox
          src={photos[current]}
          alt={captions?.[current] ?? `${label} ${current + 1}`}
          isVideo={isVideo(photos[current])}
          position={current + 1}
          total={total}
          onPaginate={paginate}
          onClose={closeViewer}
        />
      )}
    </motion.div>
  );
};

const Volunteer3DCard = memo(({
  exp,
  isExpanded,
  onToggle,
  index
}: {
  exp: VolunteerExperience;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}) => {
  const getInitials = (title: string) => {
    const w = title.trim().split(/\s+/).filter(s => s.length > 0);
    return w.length >= 2 ? (w[0][0] + w[1][0]).toUpperCase() : title.slice(0, 2).toUpperCase();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        delay: index * 0.1, 
        duration: 0.5,
        type: "spring",
        stiffness: 100
      }}
      className="row-span-9 grid grid-rows-subgrid gap-y-0 mb-6"
    >
      <article
        className="group relative rounded-2xl overflow-hidden row-span-9 grid grid-cols-[minmax(0,1fr)] grid-rows-subgrid gap-y-0"
        style={{ 
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          border: `1px solid ${exp.color}25`,
          boxShadow: `0 4px 20px ${exp.color}10, 0 1px 3px rgba(0,0,0,0.05)`,
        }}
      >
        <div 
          className="absolute top-0 left-0 right-0 z-20 h-1 transition-all duration-300 group-hover:h-1.5"
          style={{ 
            background: `linear-gradient(90deg, ${exp.color} 0%, #B58169 100%)` 
          }} 
        />

        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${exp.color}12 0%, transparent 70%)`
          }}
        />

        {exp.photos && exp.photos.length > 0 ? (
          <PhotoCarousel photos={exp.photos} color={exp.color} label="Photos" icon="photo" cover />
        ) : (
          <div
            aria-hidden="true"
            className="w-full aspect-[16/10] flex items-center justify-center"
            style={{ backgroundColor: `${exp.color}10`, color: `${exp.color}60` }}
          >
            <FaHandsHelping className="w-12 h-12" />
          </div>
        )}

        {/* display: contents — each child below is its own row of the card */}
        <div className="contents [&>*]:relative [&>*]:z-10 [&>*]:mx-5">
          <div className="flex items-start justify-between mb-3 pt-5">
            <motion.div 
              className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold"
              style={{
                background: `linear-gradient(135deg, ${exp.color}15 0%, ${exp.color}08 100%)`,
                border: `1px solid ${exp.color}30`,
                color: exp.color,
                boxShadow: `0 4px 15px ${exp.color}25`
              }}
            >
              {getInitials(exp.title)}
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full"
              style={{ 
                backgroundColor: `${exp.color}10`,
                color: "#65635a",
                border: `1px solid ${exp.color}20`
              }}
            >
              <FaCalendarAlt className="w-3 h-3" style={{ color: exp.color }} />
              {exp.date}
            </motion.div>
          </div>

          <h3
            className="text-base font-bold mb-1 transition-colors duration-300"
            style={{ color: "#2C2A35" }}
          >
            {exp.title}
          </h3>
          <motion.p
            className="text-sm font-medium mb-3 flex items-center gap-2"
            style={{ color: exp.color }}
            whileHover={{ x: 2 }}
          >
            <FaHandsHelping className="w-3 h-3 flex-shrink-0" />
            {exp.organization}
          </motion.p>

          <p
            className="text-sm mb-4"
            style={{ color: "#65635a" }}
          >
            {exp.short}
          </p>

          <motion.div 
            className="rounded-xl p-3 mb-4"
            style={{ 
              backgroundColor: `${exp.color}08`,
              border: `1px solid ${exp.color}18`
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <FaTrophy className="w-4 h-4" style={{ color: exp.color }} />
              <span 
                className="text-xs font-semibold"
                style={{ color: exp.color }}
              >
                Key Achievements
              </span>
            </div>
            <ul className="space-y-1.5">
              {exp.metrics.map((metric, idx) => (
                <motion.li 
                  key={idx} 
                  className="text-xs flex items-center gap-2"
                  style={{ color: "#65635a" }}
                  initial={{ opacity: 0, x: -5 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <motion.span 
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: exp.color }}
                    whileHover={{ scale: 1.5 }}
                  />
                  {metric}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="flex items-center gap-2 text-sm font-medium mb-3 transition-colors duration-300 px-3 py-1.5 rounded-lg justify-self-start self-start"
            style={{ 
              color: exp.color,
              backgroundColor: isExpanded ? `${exp.color}15` : "transparent",
              border: `1px solid ${isExpanded ? exp.color + "30" : "transparent"}`
            }}
            whileHover={{ scale: 1.02, backgroundColor: `${exp.color}10` }}
            whileTap={{ scale: 0.98 }}
          >
            <AnimatePresence mode="wait">
              {isExpanded ? (
                <motion.span
                  key="up"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex items-center gap-2"
                >
                  Hide Details <FaChevronUp className="w-4 h-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="down"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="flex items-center gap-2"
                >
                  Show Details <FaChevronDown className="w-4 h-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <div>
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <ul 
                  className="space-y-2 text-sm mb-4 pb-4"
                  style={{ borderBottom: `1px solid ${exp.color}12` }}
                >
                  {exp.details.map((d, idx) => (
                  <motion.li 
                      key={idx} 
                      className="flex items-start gap-2"
                      style={{ color: "#65635a" }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <span 
                        className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                        style={{ backgroundColor: exp.color }}
                      />
                      <span>{d}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Certificates Swipeable Carousel */}
                {exp.certificates && exp.certificates.length > 0 && (
                  <PhotoCarousel
                    photos={exp.certificates.map(c => c.image)}
                    captions={exp.certificates.map(c => c.name)}
                    color={exp.color}
                    label="Certificates"
                    icon="certificate"
                  />
                )}
              </motion.div>
            )}
          </AnimatePresence>
          </div>

          <div className="pb-6">
          <div className="flex flex-wrap gap-2">
            {exp.technologies.map((t, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ 
                  scale: 1.08, 
                  y: -2,
                  backgroundColor: `${exp.color}15`,
                  boxShadow: `0 4px 10px ${exp.color}20`
                }}
                className="px-2.5 py-1 text-xs font-medium rounded-full transition-all duration-300 cursor-default"
                style={{
                  backgroundColor: `${exp.color}08`,
                  color: exp.color,
                  border: `1px solid ${exp.color}20`
                }}
              >
                {t}
              </motion.span>
            ))}
          </div>

          {exp.link && (
            <motion.a
              href={exp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 pt-4 flex items-center gap-2 text-xs font-medium transition-colors duration-300"
              style={{ 
                color: exp.color,
                borderTop: `1px solid ${exp.color}12`
              }}
              onClick={(e) => e.stopPropagation()}
              whileHover={{ x: 4 }}
            >
              <FaLinkedin className="w-4 h-4" />
              <span>View on LinkedIn</span>
              <FaExternalLinkAlt className="w-3 h-3" />
            </motion.a>
          )}
          </div>
        </div>
      </article>
    </motion.div>
  );
});

Volunteer3DCard.displayName = "Volunteer3DCard";

const VolunteerExperience = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  const experiences: VolunteerExperience[] = [
    {
      id: "1",
      title: "Local Committee Vice President Outgoing Global Volunteer",
      organization: "AIESEC in Tunisia",
      date: "Feb 2024 - Feb 2025 · 1 yr 1 mo",
      short: "Led a team to boost collaboration and performance through strategic planning.",
      description:
        "My role is to develop strategy and pipelines to ensure a strong leadership experience for my members' growth, while boosting our global volunteering exchange and market expansion. I deliver all the knowledge my members need through sessions at local conferences, monthly department meetings, and one-on-one sessions. I ensure every member in my department receives personal and professional growth through dedicated guidance and mentorship. I track our KPIs, strategy, and planning, and lead attraction campaigns to provide quality knowledge to team leads. I ensure every youth who joins us in a volunteer experience is equipped with all necessary knowledge and supported throughout every part of the customer journey. Additionally, I conduct international calls and meetings to discuss opportunities for internships abroad, accommodation, and everything youth need when going overseas.",
      details: [
        "Develop strategy and pipelines to ensure strong leadership experience for member growth",
        "Ensure every member receives personal and professional growth through guidance and mentorship",
        "Boost global volunteering exchange and market expansion",
        "Deliver knowledge through sessions at local conferences",
        "Conduct monthly department meetings and one-on-one sessions",
        "Track KPIs, strategy, and planning",
        "Lead attraction campaigns to provide quality knowledge to team leads",
        "Support youth throughout every part of the customer journey",
        "Conduct international calls and meetings for overseas internship opportunities",
      ],
      technologies: ["Leadership", "Strategic Planning", "Event Management", "Team Management", "Global Relations"],
      metrics: [
        "Led team with strategy-driven member growth for 1+ year",
        "Conducted monthly department meetings and O2O sessions",
        "Tracked KPIs and strategic planning initiatives",
        "Coordinated international calls for overseas opportunities",
      ],
      color: "#8C4555",
      icon: "leadership",
      photos: [
       "/photos/dep.jfif",
        "/photos/dep_meeting.jfif",
        "/photos/dep_meet.mp4",
        "/photos/attraction.jfif",
        "/photos/lcvps.jfif",
        "/photos/depmee.jfif",
        "/photos/youthspeekform.jfif",
        "/photos/lcm.jfif"
      ],
      certificates: [
        { name: "Vice President Certificate", image: "/certificates/vice-president.png" }
      ]
    },
    {
      id: "2",
      title: "Team Lead",
      organization: "AIESEC in Tunisia",
      date: "Feb 2023 - Feb 2024 · 1 yr 1 mo",
      short: "Led team operations and international exchange programs.",
      description:
        "Served as Team Lead managing AIESEC Exchange Programs and web operations. Responsibilities included team management, AIESEC ExPa web management, international relations management, exchange participants management, and co-designing the exchange participant experience.",
      details: [
        "Team management and leadership",
        "AIESEC ExPa Web management",
        "International Relations Management",
        "Exchange Participants Management",
        "Responsible for Exchange Participant experience co-designing and tracking",
      ],
      technologies: ["Team Leadership", "Web Management", "International Relations", "Exchange Programs"],
      metrics: [
        "Led team for 1 year",
        "Managed exchange participants",
        "Coordinated international relations",
      ],
      color: "#4A90A4",
      icon: "team",
        photos: [
        "/photos/team_leader.jpg",
        "/photos/oc.jfif",
        "/photos/ocp.jfif",
      ],
      certificates: [
        { name: "Certificate of Appreciation", image: "/certificates/team-lead-certificate.jfif" }
      ]
    },
    {
      id: "3",
      title: "Member",
      organization: "AIESEC in Tunisia",
      date: "Oct 2021 - Feb 2023 · 1 yr 5 mos",
      short: "Active member contributing to AIESEC initiatives and projects.",
      description:
        "Active AIESEC member for over 1 year and 5 months, contributing to various organizational initiatives and developing leadership skills through participation in events and projects.",
      details: [
        "Participated in AIESEC initiatives",
        "Developed leadership skills",
        "Contributed to organizational projects",
      ],
      technologies: ["Leadership", "Teamwork", "Event Participation"],
      metrics: [
        "1.5+ years active membership",
        "Contributed to multiple projects",
      ],
      color: "#B58169",
      icon: "member",
         photos: [
        "/photos/oc_member.jpg",
        "/photos/oc_conference.jpg",
      ],
      certificates: [
        { name: "Certificate of Appreciation", image: "/certificates/member-certificate.png" }
      ]
    },
    {
      id: "4",
      title: "Agenda  Manager",
      organization: "AIESEC in Tunisia",
      date: "Aug 2024 - Oct 2024 · 3 mos",
      short: "Coordinated a 90+ participant local conference.",
      description:
        "Coordinated a 90+ participant local conference: sessions, themes, and logistics. Adapted real-time schedules to maximize engagement. Managed guest speakers and ensured smooth execution.",
      details: [
        "Coordinated a 90+ participant local conference: sessions, themes, and logistics",
        "Adapted real-time schedules to maximize engagement",
        "Managed guest speakers and ensured smooth execution",
      ],
      technologies: ["Event Management", "Logistics", "Public Speaking", "Coordination"],
      metrics: [
        "Managed 90+ participants",
        "100% on-time execution",
        "95% satisfaction rate",
      ],
      color: "#6B5B95",
      icon: "agenda",
      photos: [
        "/photos/conference_manager2.jfif",
        "/photos/agenda_manager_cover.png",
        
        "/photos/agenda_structure.png",
        
        "/photos/conference pic.jfif",

        
        "/photos/conf_manager_1.mp4",

      ]
    },
    {
      id: "5",
      title: "Conference Organizer",
      organization: "AIESEC in Tunisia",
      date: "May 2023 - Aug 2023 · 4 mos",
      short: "Directed a 3-day conference with cross-functional team management.",
      description:
        "Directed a 3-day conference with cross-functional team management. Ensured quality delivery and timely execution across all event activities.",
      details: [
        "Directed a 3-day conference with cross-functional team management",
        "Ensured quality delivery and timely execution across all event activities",
      ],
      technologies: ["Project Management", "Agile", "Team Leadership", "Execution"],
      metrics: [
        "3-day conference execution",
        "Led cross-functional team",
        "Zero incidents",
      ],
      color: "#5B8C7A",
      icon: "organizer",
      photos: [
        "/photos/ocp1.jpg",
        "/photos/ocp2.jpg",

      ],
      certificates: [
        { name: "Conference Organizer Certificate", image: "/certificates/conference-organizer-certificate.jpg" }
      ]
    },
    {
      id: "6",
      title: "Expansion Manager",
      organization: "AIESEC in Tunisia",
      date: "Jun 2023 - Dec 2023 · 7 mos",
      short: "Designed and executed market analysis and launch plans to grow AIESEC's footprint.",
      description:
        "Designed and executed market analysis, feasibility studies, and launch plans to grow AIESEC's footprint and youth leadership presence nationwide. Collaborated with the Member Committee to align expansion goals with national targets in membership growth, cross-cultural exchanges, and social impact initiatives.",
      details: [
        "Designed and executed market analysis, feasibility studies, and launch plans",
        "Grew AIESEC's footprint and youth leadership presence nationwide",
        "Collaborated with Member Committee to align expansion goals",
        "Focused on membership growth, cross-cultural exchanges, and social impact initiatives",
      ],
      technologies: ["Market Analysis", "Strategic Planning", "Expansion", "Social Impact"],
      metrics: [
        "7 months in role",
        "Nationwide expansion initiatives",
        "Aligned with national targets",
      ],
      color: "#8C6B45",
      icon: "expansion",
      certificates: [
        { name: "Expansion Manager Certificate", image: "/certificates/expansion-manager-certificate.jpg" }
      ]
    },
  ];

  const toggleExpand = (id: string) => setExpanded(expanded === id ? null : id);

  return (
    <section
      id="volunteering"
      className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
       
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4"
            style={{ 
              backgroundColor: "rgba(140, 69, 85, 0.1)", 
              color: "#8C4555",
              border: "1px solid rgba(140, 69, 85, 0.2)"
            }}
          >
            <FaHeart className="w-4 h-4" />
            <span>Community Impact</span>
            <FaStar className="w-4 h-4" />
          </motion.div>

          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "#2C2A35" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Volunteering{" "}
            <WavyWord>Experience</WavyWord>
          </motion.h2>

          <motion.p 
            className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#65635a" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Leadership and organizational skills demonstrated through impactful community initiatives.
          </motion.p>
        </motion.div>
        <VolunteerStats experiences={experiences} />

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-5 max-w-5xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {experiences.map((exp, i) => (
              <Volunteer3DCard
                key={exp.id}
                exp={exp}
                isExpanded={expanded === exp.id}
                onToggle={() => toggleExpand(exp.id)}
                index={i}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default VolunteerExperience;
