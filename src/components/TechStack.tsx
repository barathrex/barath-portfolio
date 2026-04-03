"use client";

import { motion, useAnimationFrame } from "framer-motion";
import { 
  Terminal, 
  Globe, 
  Cpu, 
  GitBranch, 
  Box, 
  Database, 
  Server, 
  Zap
} from "lucide-react";
import { 
  SiSpringboot,
  SiAngular,
  SiMysql,
  SiHtml5,
  SiCss,
  SiJenkins
} from "react-icons/si";
import { useRef, ReactNode, useState } from "react";

const techGroups = [
  {
    title: "Frontend",
    direction: "left" as const,
    speed: 30,
    techs: [
      { name: "Angular", icon: <SiAngular /> },
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <SiCss /> },
      { name: "TypeScript", icon: <SiAngular /> },
    ],
  },
  {
    title: "Backend",
    direction: "right" as const,
    speed: 25,
    techs: [
      { name: "Java", icon: <Server className="w-4 h-4" /> },
      { name: "Spring Boot", icon: <SiSpringboot /> },
      { name: "Microservices", icon: <Server className="w-4 h-4" /> },
      { name: "REST APIs", icon: <Globe className="w-4 h-4" /> },
      { name: "MySQL", icon: <SiMysql /> },
      { name: "Oracle SQL", icon: <Database className="w-4 h-4" /> },
    ],
  },
  {
    title: "Tools",
    direction: "left" as const,
    speed: 35,
    techs: [
      { name: "Git", icon: <GitBranch className="w-4 h-4" /> },
      { name: "Maven", icon: <Box className="w-4 h-4" /> },
      { name: "Nginx", icon: <Globe className="w-4 h-4" /> },
      { name: "Jenkins", icon: <SiJenkins /> },
      { name: "AWS S3", icon: <Database className="w-4 h-4" /> },
    ],
  },
];

function TechPill({ name, icon }: { name: string; icon: ReactNode }) {
  return (
    <div className="flex items-center gap-2 md:gap-3 px-4 py-2 md:px-6 md:py-3 rounded-full bg-white/[0.03] border border-white/10 hover:bg-[#FFEA00]/10 hover:border-[#FFEA00]/30 hover:scale-105 transition-all duration-300 group cursor-default whitespace-nowrap mx-1.5 md:mx-3">
      <span className="text-base md:text-xl text-neutral-400 group-hover:text-[#FFEA00] transition-colors flex-shrink-0">
        {icon}
      </span>
      <span className="text-xs md:text-sm font-medium text-neutral-300 group-hover:text-white transition-colors">
        {name}
      </span>
    </div>
  );
}

function MarqueeRow({ techs, direction, speed }: { 
  techs: { name: string; icon: ReactNode }[], 
  direction: "left" | "right",
  speed: number 
}) {
  const [isHovered, setIsHovered] = useState(false);
  const xPos = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useAnimationFrame((time, delta) => {
    if (isHovered) return;
    
    const moveAmount = (speed * delta) / 1000;
    if (direction === "left") {
      xPos.current -= moveAmount;
    } else {
      xPos.current += moveAmount;
    }

    if (containerRef.current) {
      // Simple wrap-around logic: the duplicated list ensures we always have content
      // We reset xPos once we've moved half the total width (since it's a 2x list)
      const halfWidth = containerRef.current.scrollWidth / 3;
      if (Math.abs(xPos.current) >= halfWidth) {
        xPos.current = 0;
      }
      containerRef.current.style.transform = `translateX(${xPos.current}px)`;
    }
  });

  // Duplicate items twice for seamless scrolling
  const items = [...techs, ...techs, ...techs];

  return (
    <div 
      className="flex py-4 overflow-hidden relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        ref={containerRef}
        className="flex whitespace-nowrap will-change-transform"
      >
        {items.map((tech, i) => (
          <TechPill key={`${tech.name}-${i}`} name={tech.name} icon={tech.icon} />
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="resume" className="relative z-20 bg-[#0a0a0a] py-14 md:py-20 px-6 md:px-12 border-t border-white/5 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFEA00]/[0.03] blur-[140px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#FFEA00]/50" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#FFEA00] font-mono">My Tools</span>
            <div className="w-8 h-px bg-[#FFEA00]/50" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter mb-4">
            Expertise
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-base leading-relaxed font-light">
            A dynamic overview of the technologies I leverage to build 
            performant, high-fidelity digital solutions.
          </p>
        </motion.div>

        <div className="relative space-y-2">
          {/* Fading Edges Mask */}
          <div className="absolute inset-y-0 left-0 w-12 md:w-32 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 md:w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none" />

          {techGroups.map((group) => (
            <div key={group.title} className="relative">
              <MarqueeRow 
                techs={group.techs} 
                direction={group.direction} 
                speed={group.speed} 
              />
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
        </motion.div>
      </div>
    </section>
  );
}
