"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

const meals = [
  { color: "#FF9800", name: "Oats with berries & almond butter", kcal: "340" },
  { color: "#4CAF50", name: "Grilled chicken quinoa bowl",        kcal: "520" },
  { color: "#9C27B0", name: "Greek yogurt with walnuts",          kcal: "180" },
  { color: "#2196F3", name: "Paneer tikka with roti & salad",     kcal: "380" },
];

export default function Hero() {
  const badgeRef  = useRef<HTMLDivElement>(null);
  const titleRef  = useRef<HTMLHeadingElement>(null);
  const descRef   = useRef<HTMLParagraphElement>(null);
  const ctasRef   = useRef<HTMLDivElement>(null);
  const trustRef  = useRef<HTMLDivElement>(null);
  const cardRef   = useRef<HTMLDivElement>(null);
  const f1Ref     = useRef<HTMLDivElement>(null);
  const f2Ref     = useRef<HTMLDivElement>(null);
  const f3Ref     = useRef<HTMLDivElement>(null);
  const bgRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Subtle bg parallax
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      gsap.to(bgRef.current, { x, y, duration: 1.8, ease: "power1.out" });
    };
    window.addEventListener("mousemove", onMove);

    // Entrance timeline
    const tl = gsap.timeline({ delay: 1.4 });
    tl.fromTo(badgeRef.current,  { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" })
      .fromTo(titleRef.current,  { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" }, "-=0.35")
      .fromTo(descRef.current,   { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7,  ease: "power3.out" }, "-=0.45")
      .fromTo(ctasRef.current,   { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6,  ease: "power3.out" }, "-=0.35")
      .fromTo(trustRef.current,  { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }, "-=0.3")
      .fromTo(cardRef.current,   { x: 72, opacity: 0, rotateY: 12 }, { x: 0, opacity: 1, rotateY: 0, duration: 1.1, ease: "power3.out" }, "-=0.9")
      .fromTo(f1Ref.current,     { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "back.out(1.7)" }, "-=0.5")
      .fromTo(f2Ref.current,     { y:  24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "back.out(1.7)" }, "-=0.4")
      .fromTo(f3Ref.current,     { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: "back.out(1.7)" }, "-=0.4");

    // Perpetual floats
    gsap.to(f1Ref.current, { y: -14, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(f2Ref.current, { y: -10, duration: 3.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.2 });
    gsap.to(f3Ref.current, { y: -8,  duration: 4.1, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.6 });

    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(155deg,#0f1409 0%,#1a2010 35%,#2a3820 65%,#3a4e28 100%)" }}>

      {/* Animated background blobs */}
      <div ref={bgRef} className="absolute inset-0 pointer-events-none will-change-transform">
        <div className="absolute top-[-10%] left-[-5%] w-[55%] h-[55%] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle,#8FAF3A 0%,transparent 70%)", filter: "blur(80px)" }} />
        <div className="absolute bottom-[-10%] right-[-5%] w-[45%] h-[45%] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle,#AFC46B 0%,transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle,#4B5D2A 0%,transparent 70%)", filter: "blur(60px)" }} />
      </div>

      {/* Dot grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center pt-28 pb-20 relative z-10">

        {/* ── Left: Text ─────────────────────────────────────────────────── */}
        <div className="text-[#F4F6F0]">
          {/* Badge */}
          <div ref={badgeRef}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium mb-7 backdrop-blur-sm"
            style={{ background: "rgba(143,175,58,0.12)", border: "1px solid rgba(143,175,58,0.28)", color: "#AFC46B" }}>
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Certified Nutritionists Only
          </div>

          {/* Title */}
          <h1 ref={titleRef}
            className="font-display leading-[1.08] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.6rem,5.5vw,4.2rem)", color: "#fff" }}>
            Expert Nutrition,<br />
            <span style={{ background: "linear-gradient(135deg,#8FAF3A,#AFC46B)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Delivered to You
            </span>
          </h1>

          {/* Desc */}
          <p ref={descRef} className="text-base sm:text-lg leading-relaxed mb-10 max-w-lg font-light"
            style={{ color: "rgba(244,246,240,0.62)" }}>
            Get personalized diet plans from certified nutritionists, and have every meal freshly prepared and delivered to your door. No guesswork, no grocery runs.
          </p>

          {/* CTAs */}
          <div ref={ctasRef} className="flex flex-wrap gap-3 sm:gap-4 mb-12">
            <button className="group relative overflow-hidden flex items-center gap-2 font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{ background: "linear-gradient(135deg,#8FAF3A,#AFC46B)", color: "#1A1F16",
                boxShadow: "0 4px 24px rgba(143,175,58,0.4)" }}>
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
              <span className="relative">Start Your Journey</span>
              <svg className="w-4 h-4 relative group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button className="flex items-center gap-2 font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base backdrop-blur-sm transition-all duration-200 hover:bg-white/20"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.18)", color: "#F4F6F0" }}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Find a Nutritionist
            </button>
          </div>

          {/* Trust row */}
          <div ref={trustRef} className="flex items-center gap-4" style={{ color: "rgba(244,246,240,0.45)", fontSize: "13px" }}>
            <div className="flex">
              {[1,2,3,4].map((i) => (
                <img key={i} src={`https://picsum.photos/seed/user${i}/68/68`} alt=""
                  className="w-8 h-8 rounded-full object-cover border-2 -ml-2 first:ml-0"
                  style={{ borderColor: "#1A1F16" }} />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 mb-0.5">
                {[...Array(5)].map((_,i) => <span key={i} className="text-[#D4A843] text-xs">★</span>)}
              </div>
              <span>2,400+ people already eating healthier</span>
            </div>
          </div>
        </div>

        {/* ── Right: Card stack ───────────────────────────────────────────── */}
        <div className="hidden lg:flex items-center justify-center relative">
          <div ref={cardRef} className="relative w-full max-w-[420px]">

            {/* Float 1 — kcal */}
            <div ref={f1Ref}
              className="absolute -top-6 -right-6 z-20 flex items-center gap-3 px-4 py-3 rounded-2xl backdrop-blur-xl text-white text-sm"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                style={{ background: "rgba(143,175,58,0.2)" }}>🔥</div>
              <div>
                <div className="font-bold text-base leading-none">1,420</div>
                <div className="text-xs mt-0.5" style={{ color: "rgba(244,246,240,0.5)" }}>kcal today</div>
              </div>
            </div>

            {/* Float 2 — plan accepted */}
            <div ref={f2Ref}
              className="absolute -bottom-4 -left-8 z-20 flex items-center gap-2.5 px-4 py-3 rounded-2xl backdrop-blur-xl text-white text-sm"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}>
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                style={{ background: "rgba(143,175,58,0.25)", color: "#8FAF3A" }}>✓</div>
              <span>Plan accepted</span>
            </div>

            {/* Float 3 — streak */}
            <div ref={f3Ref}
              className="absolute top-1/2 -right-10 z-20 flex flex-col items-center gap-1 px-3 py-2.5 rounded-2xl backdrop-blur-xl text-white"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}>
              <span className="text-xl">🏆</span>
              <div className="text-xs font-bold">14 day</div>
              <div className="text-[10px]" style={{ color: "rgba(244,246,240,0.45)" }}>streak</div>
            </div>

            {/* Main card */}
            <div className="rounded-3xl p-6 backdrop-blur-2xl"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 32px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)" }}>

              {/* Nutritionist row */}
              <div className="flex items-center gap-3 mb-5">
                <div className="relative">
                  <img src="https://picsum.photos/seed/nutri1/100/100" alt="Dr. Meera"
                    className="w-12 h-12 rounded-xl object-cover" />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 flex items-center justify-center"
                    style={{ background: "#8FAF3A", borderColor: "#1A1F16" }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-sm text-white">Dr. Meera Sharma</div>
                  <div className="text-xs mt-0.5" style={{ color: "rgba(244,246,240,0.45)" }}>Clinical Nutritionist · 12 yr exp</div>
                </div>
                <div className="ml-auto text-xs px-2.5 py-1 rounded-full font-semibold"
                  style={{ background: "rgba(143,175,58,0.15)", color: "#8FAF3A" }}>Live</div>
              </div>

              {/* Meal plan */}
              <div className="rounded-2xl p-4 mb-4"
                style={{ background: "rgba(143,175,58,0.08)", border: "1px solid rgba(143,175,58,0.18)" }}>
                <div className="flex items-center gap-1.5 text-xs font-semibold mb-3" style={{ color: "#8FAF3A" }}>
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                  </svg>
                  Today&apos;s Meal Plan
                </div>
                {meals.map((m) => (
                  <div key={m.name} className="flex items-center gap-2.5 py-2 border-b last:border-0 text-xs"
                    style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: m.color }} />
                    <span className="flex-1 truncate" style={{ color: "rgba(244,246,240,0.75)" }}>{m.name}</span>
                    <span className="font-semibold flex-shrink-0" style={{ color: "#8FAF3A" }}>{m.kcal}</span>
                  </div>
                ))}
              </div>

              {/* Macro stats */}
              <div className="grid grid-cols-3 gap-2">
                {[{ val: "142g", label: "Protein", pct: 72 }, { val: "165g", label: "Carbs", pct: 55 }, { val: "48g", label: "Fat", pct: 40 }].map((s) => (
                  <div key={s.label} className="rounded-xl p-3 text-center"
                    style={{ background: "rgba(255,255,255,0.04)" }}>
                    <div className="text-lg font-bold mb-0.5" style={{ color: "#8FAF3A" }}>{s.val}</div>
                    <div className="text-[10px] mb-2" style={{ color: "rgba(244,246,240,0.35)" }}>{s.label}</div>
                    <div className="h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                      <div className="h-full rounded-full" style={{ width: `${s.pct}%`, background: "linear-gradient(90deg,#4B5D2A,#8FAF3A)" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        style={{ color: "rgba(244,246,240,0.25)", fontSize: "11px" }}>
        <span className="tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border flex items-start justify-center pt-1.5"
          style={{ borderColor: "rgba(244,246,240,0.2)" }}>
          <div className="w-1 h-2 rounded-full animate-bounce" style={{ background: "rgba(244,246,240,0.4)" }} />
        </div>
      </div>
    </section>
  );
}
