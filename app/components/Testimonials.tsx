"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  { name: "Ananya Sharma",  role: "Lost 12kg in 3 months",     text: "NutriHive completely changed how I think about food. My nutritionist was incredibly supportive and the meal delivery made it so easy to stick to my plan.", seed: "testi1", rating: 5 },
  { name: "Vikram Nair",    role: "Muscle gain program",        text: "I've tried so many apps but nothing compares to having a real expert guide you. The personalized plan was exactly what I needed for my fitness goals.", seed: "testi2", rating: 5 },
  { name: "Priya Menon",    role: "PCOS management",            text: "Managing PCOS through diet felt overwhelming until NutriHive. My nutritionist understood my condition deeply and the results have been life-changing.", seed: "testi3", rating: 5 },
  { name: "Rahul Gupta",    role: "Corporate wellness",         text: "Our entire team uses NutriHive now. Energy levels are up, sick days are down. The ROI on employee wellness has been remarkable.", seed: "testi4", rating: 5 },
  { name: "Deepa Krishnan", role: "Post-pregnancy recovery",    text: "The care and attention I received was exceptional. My nutritionist adjusted my plan weekly based on my progress. Truly personalized service.", seed: "testi5", rating: 5 },
  { name: "Arjun Mehta",    role: "Diabetes management",        text: "Blood sugar is finally under control. The meal plans are delicious and the delivery is always on time. I can't imagine going back to my old habits.", seed: "testi6", rating: 5 },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;
    gsap.fromTo(s.querySelector(".sh"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 80%" } });
    gsap.fromTo(s.querySelectorAll(".tc"),
      { y: 52, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.09, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 72%" } });
  }, []);

  // Auto-rotate featured testimonial
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={sectionRef} id="testimonials" className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg,#1A1F16 0%,#141a0f 100%)" }}>

      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%,rgba(143,175,58,0.07),transparent 60%)" }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <div className="sh text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: "#8FAF3A" }}>
            <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
            Real Results
            <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
          </div>
          <h2 className="font-display mb-4 leading-tight text-white"
            style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            People Love NutriHive
          </h2>
          <p className="text-base sm:text-lg font-light leading-relaxed" style={{ color: "rgba(244,246,240,0.5)" }}>
            Real stories from real people who transformed their health.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, i) => (
            <div key={t.name}
              className="tc group relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 cursor-default transition-all duration-300 hover:-translate-y-1.5"
              style={{
                background: active === i ? "rgba(143,175,58,0.08)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${active === i ? "rgba(143,175,58,0.25)" : "rgba(255,255,255,0.07)"}`,
                boxShadow: active === i ? "0 16px 48px rgba(0,0,0,0.3)" : "none",
                transition: "all 0.4s ease",
              }}
              onClick={() => setActive(i)}>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.rating)].map((_,j) => (
                  <span key={j} className="text-sm" style={{ color: "#D4A843" }}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-xs sm:text-sm leading-relaxed mb-6 italic"
                style={{ color: "rgba(244,246,240,0.72)" }}>
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img src={`https://picsum.photos/seed/${t.seed}/88/88`} alt={t.name}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover"
                  style={{ outline: active === i ? "2px solid #8FAF3A" : "2px solid transparent", outlineOffset: "2px" }} />
                <div>
                  <div className="text-xs sm:text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-[10px] sm:text-xs" style={{ color: "#8FAF3A" }}>{t.role}</div>
                </div>
                {active === i && (
                  <div className="ml-auto w-2 h-2 rounded-full animate-pulse" style={{ background: "#8FAF3A" }} />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: active === i ? "24px" : "8px",
                height: "8px",
                background: active === i ? "#8FAF3A" : "rgba(255,255,255,0.2)",
              }} />
          ))}
        </div>
      </div>
    </section>
  );
}
