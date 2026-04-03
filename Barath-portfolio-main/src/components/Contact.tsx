"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { ArrowUpRight } from "lucide-react";


const links = [
  { icon: MdEmail, label: "Email", href: "mailto:barathraj.r26@outlook.com" },
  { icon: FaGithub, label: "GitHub", href: "https://github.com/barathrex" },
  { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/barathraj26?utm_source=share_via&utm_content=profile&utm_medium=member_ios" },
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com/barathslife" },
];

export default function Contact() {
  return (
    <section id="contact" className="relative z-20 bg-[#0a0a0a] py-14 md:py-20 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs uppercase tracking-widest text-[#FFEA00] font-medium mb-3">Get in Touch</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter mb-5">
            Let&apos;s work together.
          </h2>
          <div className="w-12 h-px bg-[#FFEA00]/40 mx-auto mb-6" />
          <p className="text-neutral-400 text-base max-w-md mx-auto mb-12 leading-relaxed">
            Have a project in mind or just want to say hi? I&apos;m always open to new
            opportunities and collaborations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-6 py-3.5 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:border-white/12 transition-all duration-200 w-full sm:w-auto justify-center"
            >
              <link.icon className="w-4 h-4 text-neutral-500 group-hover:text-neutral-300 transition-colors" />
              <span className="text-neutral-400 group-hover:text-neutral-200 transition-colors text-sm font-medium">
                {link.label}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
