"use client";

import { useEffect, useRef, useState } from "react";
import { Send, MapPin, Phone, Mail, CheckCircle2 } from "lucide-react";

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", program: "", message: "" });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            entry.target.querySelectorAll(".reveal").forEach((el) =>
              el.classList.add("visible")
            );
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    { icon: MapPin, label: "Address", value: "JG University, S.G. Highway, Ahmedabad, Gujarat 382470" },
    { icon: Phone, label: "Phone", value: "+91 79 2630 2630" },
    { icon: Mail, label: "Email", value: "admissions@jguni.in" },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-28 overflow-hidden">
      {/* bg */}
      <div className="absolute inset-0 grid-lines opacity-15 pointer-events-none" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute left-1/4 top-1/4 w-96 h-96 bg-blue-600/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute right-1/4 bottom-1/4 w-80 h-80 bg-purple-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top CTA banner */}
        <div className="reveal mb-16">
          <div className="glass-card rounded-3xl border border-blue-500/15 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-amber-500/5 p-10 sm:p-14 text-center relative overflow-hidden">
            {/* decorative rings */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border border-blue-500/10 pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full border border-purple-500/10 pointer-events-none" />

            <span className="program-badge mb-4 inline-block">2026–27 Admissions</span>
            <h2 className="font-syne font-700 text-4xl sm:text-6xl text-white leading-tight mb-6">
              Your Future Starts<br />
              <span className="gradient-text">Right Here</span>
            </h2>
            <p className="font-manrope text-slate-400 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              Join thousands of students who chose JG University to build a career that matters. Applications are open for all programmes.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact-form"
                className="px-8 py-3.5 rounded-2xl font-manrope font-600 text-white bg-gradient-to-r from-electric-600 to-purple-600 hover:from-electric-500 hover:to-purple-500 transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 text-base"
              >
                Apply Now — Free →
              </a>
              <a
                href="tel:+917926302630"
                className="px-8 py-3.5 rounded-2xl font-manrope font-600 text-slate-200 glass-card border border-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 text-base"
              >
                Talk to Admissions
              </a>
            </div>
          </div>
        </div>

        {/* Contact grid */}
        <div className="grid lg:grid-cols-2 gap-12" id="contact-form">
          {/* Info */}
          <div className="reveal reveal-delay-1">
            <span className="program-badge mb-4 inline-block">Get In Touch</span>
            <h3 className="font-syne font-700 text-3xl text-white mb-4 leading-tight">
              We&apos;d Love to <span className="gradient-text-blue">Hear From You</span>
            </h3>
            <p className="font-manrope text-slate-400 leading-relaxed mb-8">
              Our admissions team is available to answer all your questions about programmes, fees, scholarships, and campus life.
            </p>

            <div className="space-y-5 mb-10">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl glass-card border border-white/5 flex items-center justify-center flex-shrink-0 group-hover:border-blue-500/30 transition-colors">
                    <Icon className="w-5 h-5 text-electric-400" />
                  </div>
                  <div>
                    <p className="font-manrope text-xs text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
                    <p className="font-manrope text-slate-200 text-sm leading-snug">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="glass-card rounded-2xl border border-white/5 h-48 flex items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 grid-lines opacity-30" />
              <div className="relative z-10 text-center">
                <MapPin className="w-8 h-8 text-electric-400 mx-auto mb-2" />
                <p className="font-manrope text-slate-300 text-sm font-500">S.G. Highway, Ahmedabad</p>
                <p className="font-manrope text-slate-500 text-xs mt-1">Gujarat, India 382470</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal reveal-delay-2">
            <div className="glass-card rounded-3xl border border-white/5 p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="font-syne font-600 text-2xl text-white mb-2">Thank You!</h3>
                  <p className="font-manrope text-slate-400">
                    Our admissions team will contact you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-syne font-600 text-xl text-white mb-6">
                    Request Information
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-manrope text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Full Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 font-manrope text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="font-manrope text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 font-manrope text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-manrope text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Phone Number</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 font-manrope text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div>
                    <label className="font-manrope text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Interested Programme</label>
                    <select
                      value={form.program}
                      onChange={(e) => setForm({ ...form, program: e.target.value })}
                      className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 font-manrope text-sm text-white focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all appearance-none"
                    >
                      <option value="" className="bg-navy-900">Select a programme</option>
                      <option value="bba" className="bg-navy-900">BBA / BBA (Hons)</option>
                      <option value="btech" className="bg-navy-900">B.Tech (CSE / AI / DS)</option>
                      <option value="bca" className="bg-navy-900">BCA / B.Com</option>
                      <option value="mba" className="bg-navy-900">MBA</option>
                      <option value="mca" className="bg-navy-900">MCA</option>
                      <option value="phd" className="bg-navy-900">Ph.D</option>
                      <option value="cert" className="bg-navy-900">Certificate Course</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-manrope text-xs text-slate-400 uppercase tracking-wider mb-1.5 block">Message (optional)</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-white/3 border border-white/8 rounded-xl px-4 py-3 font-manrope text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:bg-blue-500/5 transition-all resize-none"
                      placeholder="Any specific questions..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-manrope font-600 text-white bg-gradient-to-r from-electric-600 to-purple-600 hover:from-electric-500 hover:to-purple-500 transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-0.5"
                  >
                    Send Enquiry
                    <Send className="w-4 h-4" />
                  </button>

                  <p className="font-manrope text-xs text-slate-600 text-center">
                    We respect your privacy. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
