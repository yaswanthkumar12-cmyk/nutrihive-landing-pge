"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { target: 2400,  suffix: "+", label: "Active Users",            icon: "👥", desc: "and growing every day" },
  { target: 85,    suffix: "+", label: "Certified Nutritionists", icon: "🎓", desc: "verified professionals" },
  { target: 48000, suffix: "+", label: "Meals Delivered",         icon: "🍱", desc: "fresh, on time" },
  { target: 96,    suffix: "%", label: "Satisfaction Rate",       icon: "⭐", desc: "from verified reviews" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(section.querySelectorAll(".sc"),
      { y: 48, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, stagger: 0.14, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 78%" } });

    section.querySelectorAll(".sn").forEach((el, i) => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: stats[i].target, duration: 2.2, ease: "power2.out",
        scrollTrigger: { trigger: section, start: "top 78%", once: true },
        onUpdate() { el.textContent = Math.round(obj.val).toLocaleString() + stats[i].suffix; },
      });
    });
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-20 sm:py-24"
      style={{ background: "linear-gradient(180deg,#1A1F16 0%,#141a0f 100%)" }}>

      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% -10%,rgba(143,175,58,0.1),transparent 65%)" }} />

      {/* Top border line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px"
        style={{ background: "linear-gradient(90deg,transparent,#8FAF3A,transparent)" }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((s) => (
            <div key={s.label} className="sc group relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-center overflow-hidden cursor-default transition-all duration-300 hover:-translate-y-1"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>

              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 0%,rgba(143,175,58,0.08),transparent 70%)" }} />

              <div className="text-2xl sm:text-3xl mb-3">{s.icon}</div>
              <div className="sn font-display mb-1 leading-none"
                style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#8FAF3A" }}>
                0{s.suffix}
              </div>
              <div className="text-xs sm:text-sm font-semibold mb-1" style={{ color: "#F4F6F0" }}>{s.label}</div>
              <div className="text-[11px] sm:text-xs" style={{ color: "rgba(244,246,240,0.35)" }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
