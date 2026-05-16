"use client";

import { GraduationCap, ArrowUp, Twitter, Linkedin, Youtube, Instagram } from "lucide-react";

const footerLinks = {
  Programmes: [
    "MBA", "BBA", "B.Tech", "BCA", "B.Com", "MCA", "Ph.D", "Certificates",
  ],
  University: [
    "About JG University", "Our Leadership", "Faculty Members", "Campus Life", "News & Events",
  ],
  Admissions: [
    "How to Apply", "Eligibility Criteria", "Fee Structure", "Scholarships", "International Students",
  ],
  Connect: [
    "Contact Us", "Campus Tour", "Alumni Network", "Industry Partners", "Media & Press",
  ],
};

const socials = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      {/* subtle bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/50 to-navy-950 pointer-events-none" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top row */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4 group w-fit">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-electric-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="leading-none">
                <span className="font-syne font-800 text-lg text-white tracking-tight">
                  JG<span className="text-electric-400"> University</span>
                </span>
              </div>
            </a>
            <p className="font-manrope text-slate-500 text-sm leading-relaxed mb-6 max-w-xs">
              A New Age Tech-Driven University offering industry-aligned programmes for tomorrow&apos;s leaders. UGC Approved.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl glass-card border border-white/5 flex items-center justify-center text-slate-500 hover:text-electric-400 hover:border-blue-500/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-syne font-600 text-white text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-manrope text-slate-500 text-sm hover:text-slate-200 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Accreditations bar */}
        <div className="glass-card rounded-2xl border border-white/5 px-6 py-4 mb-8 flex flex-wrap items-center justify-center gap-6">
          {["UGC Approved", "NEP 2020 Compliant", "NAAC", "NIRF Ranked", "AICTE Approved"].map(
            (badge) => (
              <div key={badge} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="font-manrope text-xs text-slate-400 tracking-wide">{badge}</span>
              </div>
            )
          )}
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
          <p className="font-manrope text-xs text-slate-600">
            © {new Date().getFullYear()} JG University. All rights reserved. Sponsored by ASIA Charitable Trust.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-manrope text-xs text-slate-600 hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="font-manrope text-xs text-slate-600 hover:text-slate-400 transition-colors">Terms of Use</a>
            <button
              onClick={scrollTop}
              className="w-8 h-8 rounded-xl glass-card border border-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:border-blue-500/30 transition-all duration-200"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
