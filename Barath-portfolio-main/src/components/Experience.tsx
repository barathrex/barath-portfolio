"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Software Engineer",
    company: "Tata Consultancy Services",
    period: "2024 — Present",
    desc: "Developed and maintained enterprise applications using Java, Spring Boot, microservices, and Angular. Designed and implemented RESTful APIs. Investigated and resolved production incidents reducing downtime. Integrated WhatsApp Chatbot and Document Generation System storing PDFs in AWS S3.",
    tags: ["Java", "Spring Boot", "Microservices", "Angular", "REST APIs", "AWS S3", "MySQL"],
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative z-20 bg-[#0e0e0e] py-16 md:py-28 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <p className="text-xs uppercase tracking-widest text-[#FFEA00] font-medium mb-3">Experience</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-4">
            Where I&apos;ve Worked
          </h2>
          <p className="text-neutral-400 max-w-xl">
            2+ years of professional experience building scalable enterprise applications and integrating real-time services.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-[#FFEA00]/20 hidden md:block" />

          <div className="grid gap-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative md:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-[19px] top-8 w-3 h-3 rounded-full bg-[#FFEA00] hidden md:block ring-4 ring-[#0e0e0e]" />

                <div className="p-6 md:p-8 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-4 h-4 text-[#FFEA00] flex-shrink-0" />
                      <h3 className="text-lg font-semibold text-neutral-100">{exp.role}</h3>
                    </div>
                    <span className="text-sm text-neutral-500 font-mono">{exp.period}</span>
                  </div>
                  <p className="text-neutral-400 text-sm font-medium mb-3">{exp.company}</p>
                  <p className="text-neutral-500 text-sm leading-relaxed mb-4">{exp.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs text-neutral-400 border border-white/[0.08] bg-white/[0.03] rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
