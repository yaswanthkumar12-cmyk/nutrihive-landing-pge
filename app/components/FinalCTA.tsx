"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const perks = [
  { icon: "✓", text: "7-day free trial" },
  { icon: "✓", text: "No credit card required" },
  { icon: "✓", text: "Cancel anytime" },
  { icon: "✓", text: "Instant access" },
];

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;

    gsap.fromTo(s.querySelectorAll(".ca"),
      { y: 44, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 80%" } });

    // Subtle parallax on the bg blobs
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 24;
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      gsap.to(bgRef.current, { x, y, duration: 2, ease: "power1.out" });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-24 sm:py-36"
      style={{ background: "linear-gradient(155deg,#0f1409 0%,#1a2010 40%,#2a3820 70%,#3a4e28 100%)" }}>

      {/* Animated blobs */}
      <div ref={bgRef} className="absolute inset-0 pointer-events-none will-change-transform">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-25"
          style={{ background: "radial-gradient(circle,#8FAF3A,transparent 70%)", filter: "blur(90px)" }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle,#AFC46B,transparent 70%)", filter: "blur(110px)" }} />
      </div>

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center relative z-10">

        {/* Eyebrow */}
        <div className="ca inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-6"
          style={{ color: "#AFC46B" }}>
          <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
          Start Today
          <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
        </div>

        {/* Headline */}
        <h2 className="ca font-display leading-tight mb-6 text-white"
          style={{ fontSize: "clamp(2.4rem,5.5vw,4rem)" }}>
          Your Healthiest Self<br />
          <span style={{ background: "linear-gradient(135deg,#8FAF3A,#AFC46B)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Starts Here
          </span>
        </h2>

        {/* Sub */}
        <p className="ca text-base sm:text-lg font-light leading-relaxed mb-10 max-w-xl mx-auto"
          style={{ color: "rgba(244,246,240,0.58)" }}>
          Join thousands of people who&apos;ve transformed their health with expert guidance and fresh meal delivery.
        </p>

        {/* CTAs */}
        <div className="ca flex flex-wrap gap-3 sm:gap-4 justify-center mb-10">
          <button className="group relative overflow-hidden flex items-center gap-2 font-bold px-7 sm:px-10 py-4 sm:py-5 rounded-full text-sm sm:text-base transition-all duration-300 hover:scale-105"
            style={{ background: "linear-gradient(135deg,#8FAF3A,#AFC46B)", color: "#1A1F16",
              boxShadow: "0 6px 32px rgba(143,175,58,0.45)" }}>
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
            <span className="relative">Start Your Free Trial</span>
            <svg className="w-4 h-4 relative group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button className="flex items-center gap-2 font-semibold px-7 sm:px-10 py-4 sm:py-5 rounded-full text-sm sm:text-base backdrop-blur-sm transition-all duration-200 hover:bg-white/15"
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", color: "#F4F6F0" }}>
            View All Plans
          </button>
        </div>

        {/* Perks */}
        <div className="ca flex flex-wrap justify-center gap-x-6 gap-y-2">
          {perks.map((p) => (
            <div key={p.text} className="flex items-center gap-1.5 text-xs sm:text-sm"
              style={{ color: "rgba(244,246,240,0.45)" }}>
              <span className="text-[#8FAF3A] font-bold">{p.icon}</span>
              {p.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
