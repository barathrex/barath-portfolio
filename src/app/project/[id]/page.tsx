"use client";

import { projects } from "@/data/projects";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useRef } from "react";

/* ─── Reusable atoms ─── */
function SectionNumber({ n }: { n: string }) {
  return (
    <span className="text-[11px] font-mono text-[#FFEA00]/40 tracking-[0.3em] uppercase">
      {n}
    </span>
  );
}

function Divider() {
  return <div className="h-px w-full bg-white/[0.06]" />;
}

/* ─── Page ─── */
export default function ProjectPage() {
  const params = useParams();
  const id = params.id as string;

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const projectIndex = projects.findIndex((p) => p.id === id);
  const project = projects[projectIndex];
  // Parallax
  const heroImgY = useTransform(smoothProgress, [0, 0.15], [0, 80]);
  const heroImgScale = useTransform(smoothProgress, [0, 0.15], [1, 1.08]);
  const overviewY = useTransform(smoothProgress, [0.08, 0.22], [60, 0]);
  const overviewOpacity = useTransform(smoothProgress, [0.08, 0.2], [0, 1]);

  if (!project || !project.caseStudy) {
    return notFound();
  }

  const cs = project.caseStudy;

  return (
    <main
      ref={containerRef}
      className="bg-[#050505] text-white selection:bg-[#FFEA00] selection:text-black"
    >
      {/* ════════════════════ NAV ════════════════════ */}
      <nav className="fixed top-0 left-0 w-full z-[100] pointer-events-none">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 flex justify-between items-center">
          <Link
            href="/#works"
            className="pointer-events-auto group flex items-center gap-3"
          >
            <div className="w-11 h-11 rounded-full border border-white/10 bg-black/60 backdrop-blur-2xl flex items-center justify-center group-hover:border-[#FFEA00]/40 transition-all">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <span className="hidden md:block text-[11px] text-neutral-500 group-hover:text-neutral-300 tracking-widest uppercase transition-colors">
              Back
            </span>
          </Link>

          <div className="pointer-events-auto px-5 h-11 rounded-full border border-white/10 bg-black/60 backdrop-blur-2xl flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#FFEA00]" />
            <span className="text-[10px] text-neutral-500 uppercase tracking-[0.2em]">
              Case Study
            </span>
          </div>
        </div>
      </nav>

      {/* ════════════════════ HERO ════════════════════ */}
      <section className="relative h-[100svh] min-h-[700px] w-full overflow-hidden">
        {/* Background image */}
        <motion.div
          style={{ y: heroImgY, scale: heroImgScale }}
          className="absolute inset-0"
        >
          <Image
            src={cs.innerImage}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#050505]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        </motion.div>

        {/* Hero content — bottom-aligned editorial layout */}
        <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24">
          <div className="max-w-[1440px] mx-auto w-full px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Project number */}
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-[#FFEA00]/40" />
                <span className="text-[11px] text-[#FFEA00]/70 tracking-[0.3em] uppercase font-mono">
                  Project {String(projectIndex + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-[12vw] md:text-[7vw] lg:text-[5.5vw] font-black leading-[0.85] uppercase tracking-tighter mb-8">
                {project.title}
              </h1>

              {/* Metadata strip */}
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] tracking-widest uppercase text-neutral-400">
                <div className="flex items-center gap-3">
                  <span className="text-neutral-600">Role</span>
                  <span className="text-white/80">{cs.role}</span>
                </div>
                <div className="hidden md:block w-px h-3 bg-white/10" />
                <div className="flex items-center gap-3">
                  <span className="text-neutral-600">Stack</span>
                  <span className="text-white/80">
                    {project.tags.slice(0, 3).join(" / ")}
                    {project.tags.length > 3 && ` +${project.tags.length - 3}`}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
        >
          <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </section>

      {/* ════════════════════ OVERVIEW — EDITORIAL SPLIT ════════════════════ */}
      <section className="relative py-32 md:py-48 bg-[#050505]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <motion.div style={{ y: overviewY, opacity: overviewOpacity }}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
              {/* Left — large quote */}
              <div className="lg:col-span-7">
                <SectionNumber n="01 — Overview" />
                <h2 className="mt-6 text-2xl md:text-[2.5rem] lg:text-[2.8rem] font-light leading-[1.25] tracking-tight text-neutral-200">
                  {cs.about}
                </h2>
              </div>

              {/* Right — metadata grid */}
              <div className="lg:col-span-5 lg:pt-12">
                <div className="space-y-0">
                  <Divider />
                  {[
                    { label: "Role", value: cs.role },
                    {
                      label: "Tech Stack",
                      value: project.tags.join(", "),
                    },
                    {
                      label: "Deliverables",
                      value: cs.deliverables?.join(", ") ?? "—",
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="py-6 grid grid-cols-[100px_1fr] md:grid-cols-[120px_1fr] gap-4">
                        <span className="text-[11px] text-neutral-600 uppercase tracking-widest pt-1">
                          {item.label}
                        </span>
                        <span className="text-[15px] text-neutral-300 leading-relaxed">
                          {item.value}
                        </span>
                      </div>
                      <Divider />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════ HIGHLIGHT BANNER ════════════════════ */}
      <section className="relative py-32 md:py-44 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={project.image || cs.innerImage}
            alt={project.title}
            fill
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/60 to-[#050505]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 text-center">
          <span className="text-[11px] text-[#FFEA00]/40 tracking-[0.3em] uppercase font-mono">
            Core Focus
          </span>
          <p className="mt-6 text-2xl md:text-4xl lg:text-5xl font-light text-neutral-300 leading-snug tracking-tight max-w-4xl mx-auto">
            {cs.features[0]}
          </p>
        </div>
      </section>

      {/* ════════════════════ RESPONSIBILITIES — NUMBERED PROCESS ════════════════════ */}
      <section className="relative py-32 md:py-48 bg-[#050505]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Sticky label */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <SectionNumber n="02 — Process" />
                <h2 className="mt-6 text-4xl md:text-5xl font-bold uppercase tracking-tighter leading-[0.95]">
                  Key
                  <br />
                  Responsibilities
                </h2>
                <p className="mt-6 text-neutral-500 text-[15px] leading-relaxed max-w-sm">
                  A breakdown of core contributions and the technical
                  decisions behind the {project.title} build.
                </p>
              </div>
            </div>

            {/* Numbered items */}
            <div className="lg:col-span-8">
              <div className="space-y-0">
                {cs.features.map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                  >
                    <Divider />
                    <div className="group py-8 md:py-10 grid grid-cols-[40px_1fr] md:grid-cols-[60px_1fr] gap-4 items-start hover:bg-white/[0.01] transition-colors -mx-4 px-4 rounded-xl">
                      <span className="text-[28px] md:text-[32px] font-bold text-white/[0.07] group-hover:text-[#FFEA00]/20 transition-colors leading-none tracking-tighter">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-[15px] md:text-[17px] text-neutral-400 group-hover:text-neutral-200 leading-relaxed transition-colors">
                        {f}
                      </p>
                    </div>
                  </motion.div>
                ))}
                <Divider />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════ DELIVERABLES — LARGE NUMBER GRID ════════════════════ */}
      {cs.deliverables && cs.deliverables.length > 0 && (
        <section className="relative py-32 md:py-48 bg-[#0a0a0a]">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <SectionNumber n="03 — Deliverables" />
            <h2 className="mt-6 mb-16 text-4xl md:text-5xl font-bold uppercase tracking-tighter leading-[0.95]">
              What Was Shipped
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] rounded-3xl overflow-hidden">
              {cs.deliverables.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="group bg-[#0a0a0a] p-8 md:p-10 flex flex-col justify-between min-h-[220px] hover:bg-[#0e0e0e] transition-colors"
                >
                  <span className="text-[48px] md:text-[56px] font-black text-white/[0.04] group-hover:text-[#FFEA00]/10 transition-colors leading-none tracking-tighter">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-white/90 tracking-tight mb-2">
                      {item}
                    </h3>
                    <div className="h-0.5 w-8 bg-[#FFEA00]/30 group-hover:w-16 transition-all duration-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════ CHALLENGES — DARK EDITORIAL ════════════════════ */}
      {cs.challenges && cs.challenges.length > 0 && (
        <section className="relative py-32 md:py-48 bg-[#050505] overflow-hidden">
          {/* Accent glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFEA00]/[0.02] rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
              <div className="lg:col-span-4">
                <SectionNumber n="04 — Challenges" />
                <h2 className="mt-6 text-4xl md:text-5xl font-bold uppercase tracking-tighter leading-[0.95]">
                  Hard
                  <br />
                  Problems
                </h2>
                <p className="mt-6 text-neutral-500 text-[15px] leading-relaxed max-w-sm">
                  The real engineering happens at the friction points. These
                  are the constraints that shaped the architecture.
                </p>
              </div>

              <div className="lg:col-span-8 space-y-0">
                {cs.challenges.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: i * 0.12, duration: 0.6 }}
                  >
                    <div className="group py-10 md:py-12 border-b border-white/[0.06] last:border-0">
                      <div className="flex items-start gap-6">
                        <span className="text-[#FFEA00]/30 text-sm font-mono mt-1 shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-lg md:text-xl lg:text-2xl font-light text-neutral-400 group-hover:text-neutral-200 leading-snug transition-colors duration-500">
                          {c}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════ TECH STACK — PILLS ════════════════════ */}
      <section className="relative py-24 bg-[#0a0a0a]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <Divider />
          <div className="py-16 flex flex-col md:flex-row items-start md:items-center gap-8">
            <span className="text-[11px] text-neutral-600 uppercase tracking-widest shrink-0">
              Built With
            </span>
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-5 py-2.5 rounded-full border border-white/[0.06] bg-white/[0.02] text-[13px] text-neutral-400 hover:border-[#FFEA00]/20 hover:text-white transition-all cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <Divider />
        </div>
      </section>

      {/* ════════════════════ FOOTER ════════════════════ */}
      <footer className="py-16 bg-[#050505]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col items-center gap-8">
          <Link
            href="/#works"
            className="group inline-flex items-center gap-4 text-[13px] text-neutral-500 hover:text-white transition-colors uppercase tracking-widest"
          >
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#FFEA00]/40 transition-all">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            Back to Portfolio
          </Link>
          <div className="flex items-center gap-4 text-[10px] text-neutral-700 uppercase tracking-[0.4em]">
            <div className="h-px w-8 bg-white/[0.06]" />
            Abdul Azeez &mdash; 2024
            <div className="h-px w-8 bg-white/[0.06]" />
          </div>
        </div>
      </footer>
    </main>
  );
}
