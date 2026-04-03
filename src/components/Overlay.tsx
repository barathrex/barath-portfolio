import { motion, MotionValue, useTransform, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const nameLetters = "BARATHRAJ R".split("");

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/barathrex", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/barathraj26?utm_source=share_via&utm_content=profile&utm_medium=member_ios", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://instagram.com/barathslife", label: "Instagram" },
  { icon: MdEmail, href: "mailto:barathraj.r26@outlook.com", label: "Email" },
];

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const [heroVisible, setHeroVisible] = useState(true);

  // Hero: stays longer, fully gone by 18%
  const heroOpacity = useTransform(scrollYProgress, [0, 0.13, 0.18], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.18], [0, -60]);

  // Hide hero element from DOM once scrolled past
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setHeroVisible(v < 0.19);
  });

  // Section 2: starts at 17%
  const opacity2 = useTransform(scrollYProgress, [0.17, 0.25, 0.5, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.17, 0.55], [50, -50]);

  // Section 3: 60% to 85%
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.8, 0.85], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.85], [50, -50]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-center">
      {/* ── Header nav — top right ── */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-8 right-8 md:top-10 md:right-12 hidden md:flex items-center gap-6 md:gap-8 pointer-events-auto z-50"
      >
        {["About", "Experience", "Works", "Contact"].map((item, i) => (
          <motion.a
            key={item}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.8 + i * 0.08 }}
            href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(item.toLowerCase().replace(/\s+/g, "-"))?.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-xs text-neutral-400 hover:text-white tracking-wide uppercase transition-colors duration-200"
          >
            {item}
          </motion.a>
        ))}

        <motion.a
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.8 + 4 * 0.08 }}
          href="/Barathraj_R.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-1.5 text-xs text-[#FFEA00] tracking-wide uppercase font-medium px-3 py-1.5 rounded-full border border-[#FFEA00]/25 hover:bg-[#FFEA00]/10 transition-all duration-200"
        >
          Resume
          <svg
            className="w-3 h-3 opacity-0 -ml-1 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
          </svg>
        </motion.a>
      </motion.nav>

      {/* ── Mobile nav ── */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="absolute top-6 left-6 right-6 flex md:hidden items-center justify-between pointer-events-auto z-50"
      >
        <div className="flex items-center gap-5">
          {["About", "Works", "Contact"].map((item, i) => (
            <motion.a
              key={item}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.8 + i * 0.08 }}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.toLowerCase().replace(/\s+/g, "-"))?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-[11px] text-neutral-400 tracking-wide uppercase py-1"
            >
              {item}
            </motion.a>
          ))}
        </div>
        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.1 }}
          href="/Barathraj_R.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] text-[#FFEA00] tracking-wide uppercase font-medium px-3 py-1.5 rounded-full border border-[#FFEA00]/25"
        >
          Resume
        </motion.a>
      </motion.nav>

      {/* ── Hero Intro — Left-Side ── */}
      {heroVisible && (
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 flex items-end pb-28 md:items-center md:pb-0 justify-start text-left p-6 md:p-24 pointer-events-none"
        >
          <div className="drop-shadow-xl max-w-2xl max-[660px]:max-w-[75vw]">
            {/* Status & Location badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="flex flex-wrap items-center gap-4 mb-4 md:mb-6"
            >
            </motion.div>

            {/* I'm */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-3xl font-medium text-neutral-500 mb-1 md:mb-2"
            >
              I&apos;m
            </motion.p>

            {/* Name — letter-by-letter stagger */}
            <div className="flex items-center overflow-hidden mb-2 md:mb-4">
              {nameLetters.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: 80, opacity: 0, rotateX: 90 }}
                  animate={{ y: 0, opacity: 1, rotateX: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.5 + i * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`text-3xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tighter inline-block ${
                    letter === " " ? "w-3 sm:w-4 md:w-6" : ""
                  }`}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </div>

            {/* Fullstack Developer */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-base md:text-2xl text-neutral-600 font-medium tracking-wide flex items-center gap-3"
            >
              Java Full Stack Developer
              <span className="h-px w-12 bg-neutral-700 hidden md:block" />
            </motion.p>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 md:mt-6 text-sm md:text-lg text-neutral-500 max-w-md leading-relaxed font-light italic"
            >
              &ldquo;Crafting high-performance web experiences with precision and purpose.&rdquo;
            </motion.p>

            {/* Gold line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 1, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 md:mt-8 h-px bg-[#FFEA00]/40"
            />

            {/* Socials */}
            <div className="mt-8 md:mt-10 flex items-center gap-5 pointer-events-auto">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1.7 + i * 0.1 }}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-neutral-500 hover:text-[#FFEA00] hover:border-[#FFEA00]/30 hover:bg-[#FFEA00]/5 transition-all duration-300"
                  aria-label={link.label}
                >
                  <link.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Scroll hint */}
      {heroVisible && (
        <motion.div
          style={{ opacity: heroOpacity }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 right-8 md:bottom-10 md:right-10 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-[10px] md:text-xs text-neutral-500 tracking-widest uppercase" style={{ writingMode: "vertical-rl" }}>Scroll</span>
          <motion.div
  animate={{ y: [0, 6, 0] }}
  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
  className="flex flex-col items-center"
>
  <div className="w-px h-6 md:h-6 bg-gradient-to-b from-neutral-500 to-transparent" />
  <div className="mb-2 w-2 h-2 border-r border-b border-neutral-500 rotate-45" />
</motion.div>
        </motion.div>
      )}

      {/* ── Section 2 — bottom-left on mobile, right on desktop ── */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex items-end pb-28 md:items-center md:pb-0 justify-start md:justify-end text-left md:text-right p-6 md:pr-12 md:pl-24 md:py-24 pointer-events-none"
      >
        <div className="max-w-xl max-[660px]:max-w-[70vw] drop-shadow-xl border-l-2 md:border-l-0 md:border-r-2 border-[#FFEA00]/30 pl-4 md:pl-0 md:pr-6 md:mr-0">
          <h2 className="text-2xl sm:text-3xl md:text-6xl font-bold text-white leading-tight md:pr-3">
            I Build Scalable <br />
            <span className="text-neutral-400 italic font-light">Enterprise Applications.</span>
          </h2>
          <p className="text-sm md:text-lg text-neutral-500 mt-4 md:mt-6 font-light leading-relaxed max-w-lg md:ml-auto md:pr-3">
            From robust backend systems with Java & Spring Boot to engaging user interfaces 
            with Angular & React — I bring ideas to life end-to-end.
          </p>
        </div>
      </motion.div>

      {/* ── Section 3 — bottom-left on mobile, right on desktop ── */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex items-end pb-28 md:items-center md:pb-0 justify-start md:justify-end text-left md:text-right p-6 md:p-24 pointer-events-none"
      >
        <div className="max-w-2xl max-[660px]:max-w-[70vw] drop-shadow-xl">
          <h2 className="text-2xl sm:text-3xl md:text-6xl font-bold text-white leading-tight">
            Bridging <span className="text-neutral-400">design</span> <br />
            and development.
          </h2>
          <div className="flex flex-wrap justify-start md:justify-end gap-2 mt-6 md:mt-8">
            {["Java", "Spring Boot", "Microservices", "Angular", "TypeScript", "MySQL", "AWS S3", "REST APIs"].map((tech) => (
              <span key={tech} className="px-2.5 py-1 text-[10px] md:text-sm text-neutral-300 border border-white/10 rounded-full backdrop-blur-md bg-white/5">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
