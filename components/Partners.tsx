"use client";

const partners = [
  { name: "IBM", abbr: "IBM" },
  { name: "ISRO", abbr: "ISRO" },
  { name: "SAC", abbr: "SAC" },
  { name: "Yudiz Solutions", abbr: "YUDIZ" },
  { name: "Devwerkz", abbr: "DEV" },
  { name: "Aventure", abbr: "AVN" },
  { name: "Samy Alliance", abbr: "SAMY" },
  { name: "Asian-African Chamber", abbr: "AACI" },
  { name: "Virtual Height IT", abbr: "VH-IT" },
  { name: "Coding Pro", abbr: "CODING" },
];

export default function Partners() {
  const doubled = [...partners, ...partners];

  return (
    <section className="relative py-20 overflow-hidden border-y border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <span className="program-badge inline-block mb-3">Our Partners</span>
        <p className="font-syne font-600 text-xl text-white">
          Trusted by Industry Leaders
        </p>
      </div>

      {/* Marquee row 1 */}
      <div className="relative overflow-hidden mb-4">
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((p, i) => (
            <div
              key={i}
              className="inline-flex items-center justify-center mx-4 min-w-[160px] h-16 glass-card rounded-2xl border border-white/5 px-6 hover:border-blue-500/25 transition-all duration-300 group"
            >
              <div className="text-center">
                <p className="font-syne font-700 text-sm text-slate-400 group-hover:text-electric-400 transition-colors tracking-wider">
                  {p.abbr}
                </p>
                <p className="font-manrope text-[10px] text-slate-600 group-hover:text-slate-500 transition-colors mt-0.5 whitespace-nowrap">
                  {p.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee row 2 (reverse) */}
      <div className="relative overflow-hidden">
        <div className="flex animate-marquee-reverse whitespace-nowrap">
          {doubled.reverse().map((p, i) => (
            <div
              key={i}
              className="inline-flex items-center justify-center mx-4 min-w-[160px] h-14 glass-card rounded-2xl border border-white/5 px-6 hover:border-purple-500/25 transition-all duration-300 group opacity-60"
            >
              <p className="font-syne font-600 text-xs text-slate-500 group-hover:text-purple-400 transition-colors tracking-widest">
                {p.abbr}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
