"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer",
    program: "Alumni",
    quote:
      "As a celebrity singer today, I owe a great deal to JG for shaping me into the person I am. The faculty members were more than just teachers — they served as mentors who supported and guided us at every step of our academic journey.",
    initials: "JG",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Parth Rupareliya",
    role: "Art Director",
    program: "Alumni",
    quote:
      "JG offers an exceptional academic curriculum that emphasizes both theoretical and practical learning. The faculty are highly experienced and dedicated to providing personalized attention and support to their students.",
    initials: "PR",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Parth Raval",
    role: "Creative Producer, Colors Gujarati",
    program: "Alumni",
    quote:
      "The emphasis on practical learning through internships and industry collaborations gave me valuable hands-on experience. I am grateful for the support from professors and peers that shaped me into a successful media professional.",
    initials: "PR",
    color: "from-amber-500 to-orange-500",
  },
  {
    name: "Yatendra Sinh Joddha",
    role: "Technical Lead, TCS",
    program: "BCA Graduate",
    quote:
      "My work has benefited greatly from the emphasis on practical learning and my dedication to keeping up with the most recent developments in computer science — foundations I built at JG University.",
    initials: "YJ",
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Disha Thaker",
    role: "Project Associate, Cognizant",
    program: "BCA Graduate",
    quote:
      "The BCA programme gave me a solid foundation in computer science and programming languages. The emphasis on practical learning through projects allowed me to immediately apply my skills professionally.",
    initials: "DT",
    color: "from-rose-500 to-red-500",
  },
  {
    name: "Krishna Soni",
    role: "Assistant Manager, ICICI Bank",
    program: "BBA Graduate",
    quote:
      "The university places a strong emphasis on personality development in addition to academics, which helped me create a fulfilling profession. I was encouraged to uncover skills I had no idea I possessed.",
    initials: "KS",
    color: "from-violet-500 to-purple-600",
  },
  {
    name: "Shrushti Raval",
    role: "Recruitment Consultant",
    program: "BBA Graduate",
    quote:
      "JG was instrumental in shaping my career and helping me achieve my professional goals. The focus on experiential learning through internships and real-world projects prepared me for the challenges of the real world.",
    initials: "SR",
    color: "from-sky-500 to-blue-500",
  },
  {
    name: "Stavan Doshi",
    role: "Business Owner, The Golden Time",
    program: "B.Com Graduate",
    quote:
      "JG University's strong emphasis on entrepreneurship and innovation inspired me to pursue my dream of expanding my business. The mentorship programs and access to opportunities were invaluable in turning my vision into reality.",
    initials: "SD",
    color: "from-yellow-400 to-amber-500",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 4500);
    return () => clearInterval(id);
  }, [isPaused]);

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

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* bg decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-blue-600/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <span className="program-badge mb-4 inline-block">Alumni Voices</span>
          <h2 className="font-syne font-700 text-4xl sm:text-5xl text-white leading-tight mb-5">
            Stories of <span className="gradient-text">Success</span>
          </h2>
          <p className="font-manrope text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
            Hear from our graduates who are now shaping industries across the world.
          </p>
        </div>

        {/* Featured testimonial */}
        <div className="reveal reveal-delay-1 mb-10">
          <div className="max-w-3xl mx-auto glass-card rounded-3xl p-8 sm:p-10 border border-white/6 relative overflow-hidden">
            {/* Quote icon */}
            <div className="absolute top-6 right-8 opacity-10">
              <Quote className="w-16 h-16 text-electric-400" />
            </div>

            <div className="flex items-start gap-4 mb-6">
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center font-syne font-700 text-white text-lg flex-shrink-0 shadow-lg`}
              >
                {testimonials[current].initials}
              </div>
              <div>
                <h3 className="font-syne font-600 text-white text-lg">
                  {testimonials[current].name}
                </h3>
                <p className="font-manrope text-slate-400 text-sm">
                  {testimonials[current].role}
                </p>
                <span className="program-badge mt-1 inline-block">
                  {testimonials[current].program}
                </span>
              </div>
            </div>

            <p className="font-manrope text-slate-200 text-base sm:text-lg leading-relaxed italic">
              &ldquo;{testimonials[current].quote}&rdquo;
            </p>

            {/* Stars */}
            <div className="flex gap-1 mt-6">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mb-10 reveal reveal-delay-2">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-xl glass-card border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/30 transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current
                    ? "w-6 h-2 bg-electric-500"
                    : "w-2 h-2 bg-slate-600 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-xl glass-card border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500/30 transition-all duration-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Thumbnail row */}
        <div ref={trackRef} className="reveal reveal-delay-3">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide justify-center flex-wrap">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl glass-card border transition-all duration-200 flex-shrink-0 ${
                  i === current
                    ? "border-blue-500/40 bg-blue-500/8"
                    : "border-white/5 hover:border-white/15"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center font-syne font-700 text-xs text-white`}
                >
                  {t.initials}
                </div>
                <div className="text-left">
                  <p className="font-manrope font-600 text-xs text-white whitespace-nowrap">
                    {t.name.split(" ")[0]}
                  </p>
                  <p className="font-manrope text-[10px] text-slate-500 whitespace-nowrap">
                    {t.role.split(",")[0]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
