"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, Globe, TrendingUp, Zap } from "lucide-react";

const highlights = [
  "UGC Approved University sponsored by ASIA Charitable Trust",
  "58+ years of excellence in education since 1965",
  "Industry-relevant curriculum with emerging tech focus",
  "Collaboration with IBM, ISRO, SAC & global partners",
];

const pillars = [
  {
    icon: Zap,
    title: "Tech-Driven",
    desc: "Curriculum built around AI, blockchain, IoT, and tomorrow's technologies.",
    color: "from-blue-500/20 to-cyan-500/20",
    border: "border-blue-500/20",
    text: "text-blue-400",
  },
  {
    icon: Globe,
    title: "Global Outlook",
    desc: "Foreign university collaborations for student exchange and joint programs.",
    color: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-500/20",
    text: "text-purple-400",
  },
  {
    icon: TrendingUp,
    title: "Industry-Ready",
    desc: "Paid on-the-job training and real-world capstone projects from day one.",
    color: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-500/20",
    text: "text-amber-400",
  },
];

export default function About() {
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
    <section id="about" ref={sectionRef} className="relative py-28 overflow-hidden">
      {/* bg orb */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <div className="reveal">
              <span className="program-badge mb-4 inline-block">About JG University</span>
              <h2 className="font-syne font-700 text-4xl sm:text-5xl text-white leading-tight mb-6">
                Knowledge Beyond{" "}
                <span className="gradient-text-blue">Books</span>
              </h2>
              <p className="font-manrope text-slate-400 text-lg leading-relaxed mb-6">
                JG University empowers its students not to restrict themselves but to explore and gain wisdom beyond the pages of books. Our pedagogy is designed to match everyday challenges while bringing out the academic brilliance of every knowledge seeker.
              </p>
              <p className="font-manrope text-slate-500 leading-relaxed mb-10">
                Supported by the ASIA Charitable Trust — which has successfully managed 17 colleges and 3 schools since 1965 — JG University stands at the forefront of new-age education in India.
              </p>
            </div>

            <ul className="space-y-3 mb-10">
              {highlights.map((item, i) => (
                <li
                  key={i}
                  className={`reveal reveal-delay-${i + 1} flex items-start gap-3`}
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span className="font-manrope text-slate-300 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="reveal reveal-delay-3">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 font-manrope font-600 text-electric-400 hover:text-electric-300 transition-colors group"
              >
                Discover Our Programmes
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>

          {/* Right — cards */}
          <div className="reveal reveal-delay-2 space-y-4">
            {pillars.map(({ icon: Icon, title, desc, color, border, text }) => (
              <div
                key={title}
                className={`glass-card rounded-2xl p-6 border ${border} bg-gradient-to-r ${color} hover:scale-[1.02] transition-all duration-300 group`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} border ${border} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className={`w-5 h-5 ${text}`} />
                  </div>
                  <div>
                    <h3 className={`font-syne font-600 text-lg ${text} mb-1`}>{title}</h3>
                    <p className="font-manrope text-slate-400 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Quote card */}
            <div className="glass-card rounded-2xl p-6 border border-gold-500/15 bg-gradient-to-r from-amber-500/5 to-transparent">
              <p className="font-syne text-slate-200 text-base leading-relaxed italic mb-3">
                &ldquo;Excellence is a matter of choice. If we choose to be excellent, we will be for sure.&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold-500 to-amber-600 flex items-center justify-center text-xs font-syne font-700 text-white">
                  AD
                </div>
                <div>
                  <p className="font-manrope font-600 text-sm text-white">Dr. CA Achyut Dani</p>
                  <p className="font-manrope text-xs text-slate-500">Director-General & Provost</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
