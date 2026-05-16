"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Play, Award, Users, BookOpen, Building2 } from "lucide-react";

const stats = [
  { icon: Users, value: 5000, suffix: "+", label: "Active Students" },
  { icon: BookOpen, value: 40, suffix: "+", label: "Programmes Offered" },
  { icon: Award, value: 95, suffix: "%", label: "Placement Rate" },
  { icon: Building2, value: 17, suffix: "+", label: "Colleges Under Trust" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [videoModal, setVideoModal] = useState(false);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: {
      x: number; y: number; r: number;
      vx: number; vy: number; alpha: number;
    }[] = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96,165,250,${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(96,165,250,${0.08 * (1 - d / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden mesh-bg"
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-lines opacity-40" style={{ zIndex: 0 }} />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-amber-500/5 blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-blue-500/20 text-blue-300 text-sm font-manrope font-500 mb-8"
            style={{ animation: "fadeUp 0.5s ease 0.1s both" }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Admissions Open 2026–27 · UGC Approved University
          </div>

          {/* Headline */}
          <h1
            className="font-syne font-800 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.05] tracking-tight mb-6"
            style={{ animation: "fadeUp 0.6s ease 0.2s both" }}
          >
            Shape Your
            <br />
            <span className="gradient-text">Future Today</span>
          </h1>

          {/* Sub */}
          <p
            className="font-manrope text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
            style={{ animation: "fadeUp 0.6s ease 0.35s both" }}
          >
            JG University is a New Age Tech-Driven University offering industry-aligned programmes that evolve with future demand — empowering students to lead, innovate, and excel.
          </p>

          {/* CTA */}
          <div
            className="flex flex-wrap items-center justify-center gap-4 mb-16"
            style={{ animation: "fadeUp 0.6s ease 0.5s both" }}
          >
            <a
              href="#programs"
              className="group flex items-center gap-2 px-7 py-3.5 rounded-2xl font-manrope font-600 text-white bg-gradient-to-r from-electric-600 to-electric-500 hover:from-electric-500 hover:to-electric-400 transition-all duration-300 shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 text-base"
            >
              Explore Programmes
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <button
              onClick={() => setVideoModal(true)}
              className="group flex items-center gap-3 px-7 py-3.5 rounded-2xl font-manrope font-500 text-slate-200 glass-card hover:bg-white/8 transition-all duration-300 hover:-translate-y-1 text-base border border-white/10"
            >
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-electric-500/20 transition-colors">
                <Play className="w-3.5 h-3.5 ml-0.5" />
              </span>
              Watch Campus Tour
            </button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            style={{ animation: "fadeUp 0.6s ease 0.65s both" }}
          >
            {stats.map(({ icon: Icon, value, suffix, label }) => (
              <div
                key={label}
                className="glass-card rounded-2xl p-5 flex flex-col items-center gap-2 border border-white/5 hover:border-blue-500/20 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-electric-500/20 to-purple-500/20 flex items-center justify-center mb-1 group-hover:from-electric-500/30 group-hover:to-purple-500/30 transition-all">
                  <Icon className="w-5 h-5 text-electric-400" />
                </div>
                <div className="font-syne font-700 text-3xl text-white">
                  <AnimatedCounter target={value} suffix={suffix} />
                </div>
                <div className="text-xs text-slate-400 font-manrope font-500 text-center">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-blue-400 to-transparent animate-pulse" />
        <span className="text-xs text-slate-500 font-manrope tracking-widest uppercase">
          Scroll
        </span>
      </div>

      {/* Video Modal */}
      {videoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setVideoModal(false)}
        >
          <div className="relative w-full max-w-3xl aspect-video glass-card rounded-2xl overflow-hidden">
            <button
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              onClick={() => setVideoModal(false)}
            >
              ✕
            </button>
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/QuRupPh1kAU?autoplay=1"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
