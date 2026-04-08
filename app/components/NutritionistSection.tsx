"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clients = [
  { name: "Arjun Patel",  meta: "Weight Loss · Day 14 of 30",          status: "On Track", active: true,  seed: "client1" },
  { name: "Priya Desai",  meta: "PCOS Management · Plan sent",          status: "Pending",  active: false, seed: "client2" },
  { name: "Rohit Kumar",  meta: "Muscle Gain · Day 7 of 60",            status: "On Track", active: true,  seed: "client3" },
  { name: "Sneha Iyer",   meta: "Thyroid Diet · Consultation tomorrow", status: "Upcoming", active: false, seed: "client4" },
];

const items = [
  { num: "01", title: "Digital Client Management", desc: "Manage all your clients, their health data, and diet plans from one intuitive dashboard." },
  { num: "02", title: "Flexible Availability",     desc: "Set your own schedule. Accept bookings only when you're available — full control." },
  { num: "03", title: "Diet Plan Builder",         desc: "Create detailed meal plans with macros, ingredients, and quantities. Built for professionals." },
  { num: "04", title: "Scale Without Limits",      desc: "Reach more clients without more hours. NutriHive handles logistics so you focus on nutrition." },
];

export default function NutritionistSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;
    gsap.fromTo(s.querySelector(".nft"),
      { x: -52, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 75%" } });
    gsap.fromTo(s.querySelector(".nfv"),
      { x: 52, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 75%" } });
    gsap.fromTo(s.querySelectorAll(".nfi"),
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out",
        scrollTrigger: { trigger: s, start: "top 68%" } });
    gsap.fromTo(s.querySelectorAll(".cr"),
      { x: 20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.45, stagger: 0.1, ease: "power2.out",
        scrollTrigger: { trigger: s, start: "top 65%" } });
  }, []);

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg,#141a0f 0%,#1A1F16 100%)" }}>

      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 80% 50%,rgba(143,175,58,0.07),transparent 60%)" }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Text */}
          <div className="nft order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-5"
              style={{ color: "#8FAF3A" }}>
              <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
              For Nutritionists
            </div>
            <h2 className="font-display mb-8 leading-tight text-white"
              style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
              Grow Your Practice<br />Digitally
            </h2>

            <div className="flex flex-col gap-5">
              {items.map((item) => (
                <div key={item.num} className="nfi flex gap-4 items-start group">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                    style={{ background: "rgba(143,175,58,0.12)", color: "#8FAF3A",
                      border: "1px solid rgba(143,175,58,0.2)" }}>
                    {item.num}
                  </div>
                  <div>
                    <h4 className="font-display text-base sm:text-lg text-white mb-1">{item.title}</h4>
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "rgba(244,246,240,0.48)" }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-10 group flex items-center gap-2 font-semibold text-sm px-6 py-3.5 rounded-full transition-all duration-200 hover:scale-105"
              style={{ background: "rgba(143,175,58,0.12)", border: "1px solid rgba(143,175,58,0.3)", color: "#8FAF3A" }}>
              Join as Nutritionist
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          {/* Dashboard mockup */}
          <div className="nfv order-1 lg:order-2">
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 32px 80px rgba(0,0,0,0.4)" }}>

              {/* Window chrome */}
              <div className="flex items-center gap-2 px-5 py-4"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)" }}>
                <span className="w-3 h-3 rounded-full" style={{ background: "#E07A5F" }} />
                <span className="w-3 h-3 rounded-full" style={{ background: "#D4A843" }} />
                <span className="w-3 h-3 rounded-full" style={{ background: "#9DBF4C" }} />
                <span className="ml-3 text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>Client Dashboard — NutriHive Pro</span>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 p-4 sm:p-5"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                {[{ label: "Active Clients", val: "24" }, { label: "Plans Sent", val: "18" }, { label: "This Month", val: "₹42k" }].map((m) => (
                  <div key={m.label} className="rounded-xl p-3 text-center"
                    style={{ background: "rgba(255,255,255,0.03)" }}>
                    <div className="text-lg sm:text-xl font-bold" style={{ color: "#8FAF3A" }}>{m.val}</div>
                    <div className="text-[10px] sm:text-xs mt-0.5" style={{ color: "rgba(244,246,240,0.35)" }}>{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Client rows */}
              <div className="flex flex-col gap-2 p-4 sm:p-5">
                {clients.map((c, i) => (
                  <div key={c.name} className="cr flex items-center gap-3 p-3 rounded-xl transition-colors duration-200 hover:bg-white/5"
                    style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <img src={`https://picsum.photos/seed/${c.seed}/80/80`} alt={c.name}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs sm:text-sm font-semibold text-white truncate">{c.name}</div>
                      <div className="text-[10px] sm:text-xs truncate" style={{ color: "rgba(255,255,255,0.35)" }}>{c.meta}</div>
                    </div>
                    <span className="text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0"
                      style={{
                        background: c.active ? "rgba(143,175,58,0.15)" : "rgba(212,168,67,0.15)",
                        color: c.active ? "#8FAF3A" : "#D4A843",
                      }}>
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
