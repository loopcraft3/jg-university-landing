"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, Clock, BookOpen, Trophy } from "lucide-react";

const tabs = ["Undergraduate", "Postgraduate", "Doctoral", "Certificates"] as const;
type Tab = (typeof tabs)[number];

const programs: Record<Tab, { name: string; duration: string; highlight?: boolean }[]> = {
  Undergraduate: [
    { name: "BBA – Business Administration", duration: "3 Years", highlight: true },
    { name: "BBA (Hons)", duration: "4 Years" },
    { name: "iMBA – Integrated MBA", duration: "5 Years", highlight: true },
    { name: "B.Com / B.Com (Hons)", duration: "3–4 Years" },
    { name: "B.Com (Hons) with ACCA", duration: "4 Years", highlight: true },
    { name: "BCA – Computer Applications", duration: "3 Years" },
    { name: "B.Tech – Computer Science & Engg.", duration: "4 Years", highlight: true },
    { name: "B.Tech – AI & Data Science", duration: "4 Years" },
    { name: "B.Tech – AI & Machine Learning", duration: "4 Years", highlight: true },
    { name: "B.Sc – Forensic Science & Tech.", duration: "3–5 Years" },
    { name: "B.Sc – Quantum Computing", duration: "3–5 Years" },
    { name: "LL.B. – Law", duration: "3 Years" },
  ],
  Postgraduate: [
    { name: "MBA – Master of Business Administration", duration: "2 Years", highlight: true },
    { name: "Masters in International Trade & Finance", duration: "2 Years" },
    { name: "Masters in Aviation, Hospitality & Travel", duration: "2 Years", highlight: true },
    { name: "M.Com (Hons)", duration: "2 Years" },
    { name: "MCA – Computer Applications", duration: "2 Years", highlight: true },
    { name: "MCA – AI & Full Stack Development", duration: "2 Years" },
    { name: "M.Sc – Cyber Security & Digital Forensics", duration: "2 Years", highlight: true },
    { name: "M.Sc – Forensic Science & Technology", duration: "2 Years" },
    { name: "M.Sc – Clinical Embryology & ART", duration: "2 Years" },
    { name: "LL.M. – Master of Laws", duration: "2 Years" },
  ],
  Doctoral: [
    { name: "Ph.D – Commerce", duration: "3–5 Years", highlight: true },
    { name: "Ph.D – Management", duration: "3–5 Years" },
    { name: "Ph.D – Computing", duration: "3–5 Years", highlight: true },
    { name: "Ph.D – Interdisciplinary Studies", duration: "3–5 Years" },
    { name: "Ph.D – Law", duration: "3–5 Years" },
  ],
  Certificates: [
    { name: "Data Science, AI & Machine Learning", duration: "6 Months", highlight: true },
    { name: "Metaverse & Extended Reality", duration: "3 Months" },
    { name: "Blockchain Technology", duration: "3 Months", highlight: true },
    { name: "Cyber Security", duration: "6 Months" },
    { name: "Digital Marketing", duration: "3 Months", highlight: true },
    { name: "Full Stack Architecture", duration: "6 Months" },
    { name: "Industrial IoT", duration: "3 Months" },
    { name: "Robotic Process Automation", duration: "3 Months" },
    { name: "Mobile App Development", duration: "3 Months" },
    { name: "Azure DevOps", duration: "3 Months" },
  ],
};

const strengths = [
  {
    icon: BookOpen,
    title: "NEP 2020 Compliant",
    desc: "All programmes aligned with the National Education Policy 2020",
    color: "text-blue-400",
    bg: "from-blue-500/10 to-blue-500/5",
  },
  {
    icon: Trophy,
    title: "Industry Faculty",
    desc: "Taught by practitioners with decades of real-world experience",
    color: "text-amber-400",
    bg: "from-amber-500/10 to-amber-500/5",
  },
  {
    icon: Clock,
    title: "Flexible Duration",
    desc: "Choose from 3-month certificates to 5-year integrated degrees",
    color: "text-emerald-400",
    bg: "from-emerald-500/10 to-emerald-500/5",
  },
];

export default function Programs() {
  const [activeTab, setActiveTab] = useState<Tab>("Undergraduate");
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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="programs" ref={sectionRef} className="relative py-28 overflow-hidden">
      {/* bg decoration */}
      <div className="absolute right-0 top-1/3 w-72 h-72 bg-purple-600/8 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute left-1/4 bottom-0 w-60 h-60 bg-blue-600/6 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="program-badge mb-4 inline-block">Academic Programmes</span>
          <h2 className="font-syne font-700 text-4xl sm:text-5xl text-white leading-tight mb-5">
            Find Your <span className="gradient-text">Perfect Course</span>
          </h2>
          <p className="font-manrope text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            From undergraduate degrees to doctoral research, we offer 40+ programmes across Management, Commerce, Computing, Engineering, Law, and Science.
          </p>
        </div>

        {/* Strength pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 reveal reveal-delay-1">
          {strengths.map(({ icon: Icon, title, desc, color, bg }) => (
            <div
              key={title}
              className={`glass-card rounded-2xl p-5 border border-white/5 bg-gradient-to-br ${bg} flex items-start gap-4`}
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <div>
                <p className={`font-syne font-600 text-sm ${color} mb-1`}>{title}</p>
                <p className="font-manrope text-slate-400 text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="reveal reveal-delay-2">
          <div className="flex flex-wrap gap-2 mb-8 p-1.5 glass-card rounded-2xl w-fit mx-auto border border-white/5">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl font-manrope font-600 text-sm transition-all duration-300 ${
                  activeTab === tab
                    ? "tab-active"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Program grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {programs[activeTab].map(({ name, duration, highlight }, i) => (
              <div
                key={i}
                className={`group glass-card rounded-xl p-4 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer ${
                  highlight
                    ? "border-blue-500/20 hover:border-blue-500/40 hover:shadow-blue-500/10"
                    : "border-white/5 hover:border-white/15"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p
                      className={`font-manrope font-600 text-sm leading-snug mb-2 transition-colors ${
                        highlight ? "text-slate-100" : "text-slate-300"
                      } group-hover:text-white`}
                    >
                      {name}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span className="font-manrope text-xs text-slate-500">{duration}</span>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 flex-shrink-0 mt-0.5 transition-all duration-200 group-hover:translate-x-1 ${
                      highlight ? "text-electric-400" : "text-slate-600 group-hover:text-slate-400"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 reveal reveal-delay-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-manrope font-600 text-white bg-gradient-to-r from-electric-600 to-purple-600 hover:from-electric-500 hover:to-purple-500 transition-all duration-300 shadow-xl shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-1"
          >
            Apply for Admission
            <ArrowRight className="w-4 h-4" />
          </a>
          <p className="font-manrope text-slate-500 text-sm mt-3">
            Deadline: Rolling admissions · 2026–27 batch open
          </p>
        </div>
      </div>
    </section>
  );
}
