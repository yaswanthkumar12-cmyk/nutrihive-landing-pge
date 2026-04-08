"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: "🎥", title: "Video Consultations",    desc: "Face-to-face sessions with your nutritionist from anywhere. No commute, no waiting rooms.", tag: "Popular" },
  { icon: "📋", title: "Personalized Diet Plans", desc: "Tailored to your body, goals, allergies, and taste preferences. Not a generic template.", tag: null },
  { icon: "🚚", title: "Meal Delivery",           desc: "Freshly prepared meals delivered to your door based exactly on your diet plan. Zero prep.", tag: "New" },
  { icon: "📊", title: "Progress Tracking",       desc: "Macro breakdowns, adherence scores, and visual progress charts to keep you motivated.", tag: null },
  { icon: "🔔", title: "Smart Notifications",     desc: "Reminders for meals, appointments, water intake, and plan updates. Never miss a beat.", tag: null },
  { icon: "💳", title: "Secure Payments",         desc: "Pay securely for consultations and meal plans. Transparent pricing, no hidden charges.", tag: null },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;
    gsap.fromTo(s.querySelector(".sh"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 80%" } });
    gsap.fromTo(s.querySelectorAll(".fc"),
      { y: 52, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.09, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 72%" } });
  }, []);

  return (
    <section ref={sectionRef} id="features" className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: "#E9E9E9" }}>

      {/* Decoration */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle,rgba(143,175,58,0.12),transparent 70%)", transform: "translate(-30%,30%)" }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="sh text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: "#4B5D2A" }}>
            <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
            For Customers
            <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
          </div>
          <h2 className="font-display mb-4 leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#1a2a0a" }}>
            Everything You Need,<br className="hidden sm:block" /> Nothing You Don&apos;t
          </h2>
          <p className="text-base sm:text-lg font-light leading-relaxed" style={{ color: "rgba(75,93,42,0.6)" }}>
            A complete nutrition experience designed around your life — not the other way around.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((f) => (
            <div key={f.title}
              className="fc group relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 overflow-hidden cursor-default transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              style={{ border: "1px solid rgba(175,196,107,0.2)" }}>

              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
                style={{ background: "linear-gradient(90deg,#4B5D2A,#8FAF3A)" }} />

              {/* Tag */}
              {f.tag && (
                <div className="absolute top-4 right-4 text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ background: f.tag === "New" ? "rgba(143,175,58,0.15)" : "rgba(75,93,42,0.1)",
                    color: f.tag === "New" ? "#8FAF3A" : "#4B5D2A" }}>
                  {f.tag}
                </div>
              )}

              {/* Icon */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: "linear-gradient(135deg,rgba(75,93,42,0.07),rgba(143,175,58,0.12))" }}>
                {f.icon}
              </div>

              <h4 className="font-display text-lg sm:text-xl mb-2 sm:mb-3" style={{ color: "#1a2a0a" }}>{f.title}</h4>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "rgba(75,93,42,0.6)" }}>{f.desc}</p>

              {/* Arrow on hover */}
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
                style={{ color: "#8FAF3A" }}>
                Learn more
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
