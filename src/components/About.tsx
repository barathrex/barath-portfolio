"use client";

import { motion } from "framer-motion";
import { Code2, Server, Palette, Sparkles, FileDown } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Backend",
    desc: "Java, Spring Boot, Microservices & REST APIs.",
  },
  {
    icon: Server,
    title: "Databases",
    desc: "MySQL and Oracle SQL.",
  },
  {
    icon: Palette,
    title: "Frontend",
    desc: "Angular, HTML, CSS, TypeScript.",
  },
  {
    icon: Sparkles,
    title: "Tools & AWS",
    desc: "AWS S3, Git, Jenkins, Maven.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative z-20 bg-[#0a0a0a] py-16 md:py-28 px-6 md:px-12 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs uppercase tracking-widest text-[#FFEA00] font-medium mb-3">
              About Me
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-6">
              Java Full Stack Developer,{" "}
              <span className="text-neutral-400 font-light italic">
                backend focused.
              </span>
            </h2>
            <p className="text-neutral-400 leading-relaxed mb-8 max-w-lg">
              2+ years building enterprise applications — from scalable backend 
              systems with Spring Boot &amp; Microservices to robust integrations 
              with AWS S3 and WhatsApp Chatbots.
            </p>

            <a
              href="/Barathraj_R.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-[#FFEA00]/10 border border-[#FFEA00]/20 hover:bg-[#FFEA00]/15 hover:border-[#FFEA00]/35 transition-all duration-300"
            >
              <FileDown className="w-4 h-4 text-[#FFEA00] group-hover:translate-y-0.5 transition-transform duration-200" />
              <span className="text-sm font-medium text-[#FFEA00]">
                My Resume
              </span>
            </a>
          </motion.div>

          {/* Right — bento grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {highlights.map((item) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="group relative p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[#FFEA00]/20 hover:bg-white/[0.05] transition-all duration-300 overflow-hidden"
              >
                {/* Glow on hover */}
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-[#FFEA00]/0 group-hover:bg-[#FFEA00]/[0.04] blur-2xl transition-all duration-500 pointer-events-none" />

                <div className="relative">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mb-4 group-hover:border-[#FFEA00]/30 group-hover:bg-[#FFEA00]/5 transition-colors duration-300">
                    <item.icon className="w-[18px] h-[18px] text-neutral-500 group-hover:text-[#FFEA00] transition-colors duration-300" />
                  </div>
                  <h3 className="text-sm font-semibold text-neutral-200 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-neutral-500 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
