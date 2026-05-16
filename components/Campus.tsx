"use client";

import { useEffect, useRef } from "react";
import {
  Wifi,
  FlaskConical,
  Library,
  Cpu,
  Users2,
  Globe,
  Building,
  Lightbulb,
} from "lucide-react";

const features = [
  {
    icon: FlaskConical,
    title: "IIoT Lab",
    desc: "State-of-the-art Industrial Internet of Things laboratory for hands-on experimentation.",
    color: "from-blue-500 to-cyan-500",
    glow: "shadow-blue-500/20",
  },
  {
    icon: Cpu,
    title: "R&D + Incubation",
    desc: "Dedicated research and development centre supporting student-led innovations and startups.",
    color: "from-purple-500 to-pink-500",
    glow: "shadow-purple-500/20",
  },
  {
    icon: Library,
    title: "Tech-Enabled Library",
    desc: "A modern digital library with e-resources, research journals, and 24/7 accessibility.",
    color: "from-amber-500 to-orange-500",
    glow: "shadow-amber-500/20",
  },
  {
    icon: Wifi,
    title: "Wi-Fi Campus",
    desc: "Fully connected campus with high-speed Wi-Fi ensuring seamless digital learning.",
    color: "from-emerald-500 to-teal-500",
    glow: "shadow-emerald-500/20",
  },
  {
    icon: Globe,
    title: "Global Collaborations",
    desc: "Partnerships with foreign universities enabling student exchange and joint research programmes.",
    color: "from-sky-500 to-blue-500",
    glow: "shadow-sky-500/20",
  },
  {
    icon: Users2,
    title: "Industry Faculty",
    desc: "Instructors from academia and industry with decades of combined knowledge and expertise.",
    color: "from-rose-500 to-red-500",
    glow: "shadow-rose-500/20",
  },
  {
    icon: Building,
    title: "Modern Infrastructure",
    desc: "World-class campus facilities designed to support every aspect of student life and learning.",
    color: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/20",
  },
  {
    icon: Lightbulb,
    title: "Innovation Mindset",
    desc: "A culture of curiosity, creativity, and critical thinking embedded in every programme.",
    color: "from-yellow-400 to-amber-500",
    glow: "shadow-yellow-500/20",
  },
];

const salientPoints = [
  "NEP 2020 & UGC Compliant Programmes",
  "Faculty with Industry Experience & Academic Expertise",
  "Foreign University Collaborations for Curriculum & Student Exchange",
  "Hands-on Experience Using Industry Use-Cases & Emerging Tech",
  "Full Pay On-The-Job Training Opportunities",
  "Cross-Cultural & Cross-Sectoral Internships",
  "Course-Embedded Capstone Projects",
  "24×7 Accessibility of Facilities to Students & Faculty",
];

export default function Campus() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) =>
              el.classList.add("visible")
            );
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="campus" ref={sectionRef} className="relative py-28 overflow-hidden">
      {/* bg */}
      <div className="absolute inset-0 grid-lines opacity-20 pointer-events-none" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-purple-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="program-badge mb-4 inline-block">Campus & Facilities</span>
          <h2 className="font-syne font-700 text-4xl sm:text-5xl text-white leading-tight mb-5">
            Built for <span className="gradient-text">Tomorrow&apos;s Leaders</span>
          </h2>
          <p className="font-manrope text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            From IIoT labs to AI-powered classrooms, our campus is a living ecosystem of innovation, collaboration, and discovery.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {features.map(({ icon: Icon, title, desc, color, glow }, i) => (
            <div
              key={title}
              className={`reveal reveal-delay-${(i % 6) + 1} glass-card glass-card-hover rounded-2xl p-6 border border-white/5 group`}
            >
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg ${glow} group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-syne font-600 text-white text-base mb-2">{title}</h3>
              <p className="font-manrope text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Salient features */}
        <div className="reveal reveal-delay-2">
          <div className="glass-card rounded-3xl border border-white/5 p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <span className="program-badge mb-4 inline-block">Why Choose Us</span>
                <h3 className="font-syne font-700 text-3xl text-white mb-4 leading-tight">
                  Salient <span className="gradient-text-gold">Features</span>
                </h3>
                <p className="font-manrope text-slate-400 leading-relaxed">
                  JG University goes beyond academics — we shape future-ready individuals with the knowledge, skills, and mindset to thrive in a rapidly evolving world.
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-3">
                {salientPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 group">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-electric-500 to-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 10 10">
                        <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="font-manrope text-slate-300 text-sm leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
