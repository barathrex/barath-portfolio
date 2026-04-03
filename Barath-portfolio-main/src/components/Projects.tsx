"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { Hotel, Landmark, Newspaper } from "lucide-react";

const IconMap = {
  Hotel,
  Landmark,
  Newspaper
};

function ProjectCard({ project, index, total, targetScale }: {
  project: typeof projects[0];
  index: number;
  total: number;
  targetScale: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start start"],
  });

  const { scrollYProgress: exitProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const entryScale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const entryOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  const entryY = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const entryRotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);

  const exitScale = useTransform(exitProgress, [0.5, 1], [1, targetScale]);
  const exitRotateX = useTransform(exitProgress, [0.5, 1], [0, -4]);

  const [hasEntered, setHasEntered] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v >= 0.99) setHasEntered(true);
  });

  const scale = hasEntered ? exitScale : entryScale;
  const rotateX = hasEntered ? exitRotateX : entryRotateX;

  const topOffset = 60 + index * 24;
  const accentWidth = `${((index + 1) / total) * 100}%`;

  return (
    <div ref={cardRef} className="h-[90vh]" style={{ zIndex: index + 1 }}>
      <motion.div
        style={{
          scale,
          opacity: entryOpacity,
          y: entryY,
          rotateX,
          top: topOffset,
        }}
        className="sticky rounded-2xl overflow-hidden bg-[#111] border border-white/[0.06] shadow-2xl shadow-black/50 origin-top md:h-[480px]"
      >
        <div className="h-[2px] bg-white/[0.04]">
          <motion.div
            className="h-full bg-[#FFEA00]"
            initial={{ width: 0 }}
            whileInView={{ width: accentWidth }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 h-full">
          <div className="relative md:col-span-3 aspect-[16/10] md:aspect-auto overflow-hidden">
            <motion.img
              src={project.image}
              alt={project.title}
               className="w-full h-full object-cover"
              initial={{ scale: 1.15 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#111] opacity-0 md:opacity-100 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent md:opacity-0 pointer-events-none" />

            <div className="absolute bottom-4 left-6 md:bottom-6 md:left-8">
              <span className="text-7xl md:text-8xl font-black text-white/[0.06] select-none leading-none">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="md:col-span-2 p-8 md:p-10 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-xs font-mono text-[#FFEA00] mb-4 block tracking-wider">
                PROJECT {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-4 flex items-center gap-3">
                {project.caseStudy?.customIcon ? (
                  <div className="relative w-8 h-8 md:w-10 md:h-10 shrink-0">
                    <Image
                      src={project.caseStudy.customIcon}
                      alt={`${project.title} logo`}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  project.caseStudy?.iconName && IconMap[project.caseStudy.iconName as keyof typeof IconMap] && (
                    (() => {
                      const Icon = IconMap[project.caseStudy.iconName as keyof typeof IconMap];
                      return <Icon className="w-6 h-6 md:w-8 md:h-8 text-[#FFEA00]" />;
                    })()
                  )
                )}
                {project.title}
              </h3>
              <div className="w-8 h-px bg-[#FFEA00]/30 mb-4" />
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag, tagIndex) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + tagIndex * 0.08 }}
                    className="px-3 py-1 text-xs text-neutral-400 border border-white/[0.08] bg-white/[0.03] rounded-full"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>

              {project.caseStudy && (
                <Link href={`/project/${project.id}`}>
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.8 }}
                    className="px-6 py-3 bg-[#FFEA00] text-black font-bold rounded-lg hover:bg-white transition-colors flex items-center gap-2 group w-fit"
                  >
                    View Case Study
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </motion.button>
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="works" className="relative z-20 bg-[#0a0a0a] pt-16 md:pt-28 pb-8 md:pb-12 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">
            <span className="text-white">My </span>
            <span className="text-[#FFEA00]">Works</span>
          </h2>
        </motion.div>

        <div className="relative">
          {projects.map((project, i) => {
            const targetScale = 1 - ((projects.length - i) * 0.03);
            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                total={projects.length}
                targetScale={targetScale}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
