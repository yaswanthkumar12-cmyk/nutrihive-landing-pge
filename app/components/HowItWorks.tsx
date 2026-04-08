"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { num: "01", icon: "🔍", title: "Find Your Expert",      desc: "Browse certified nutritionists by specialty, ratings, and availability. Pick who fits your goals.", color: "#4B5D2A" },
  { num: "02", icon: "📅", title: "Book a Consultation",   desc: "Schedule a video call at your convenience. Discuss your health history, goals, and preferences.", color: "#5a7033" },
  { num: "03", icon: "📋", title: "Get Your Plan",         desc: "Your nutritionist creates a personalized diet plan with precise meals, macros, and ingredients.", color: "#6e8a3c" },
  { num: "04", icon: "🚀", title: "Eat, Track, Succeed",   desc: "We prepare and deliver every meal. Track progress, get adjustments, and watch results unfold.", color: "#8FAF3A" },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;
    gsap.fromTo(s.querySelector(".sh"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 80%" } });
    gsap.fromTo(s.querySelectorAll(".step"),
      { y: 56, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.14, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 72%" } });
    // Animate connector line
    gsap.fromTo(s.querySelector(".connector"),
      { scaleX: 0 },
      { scaleX: 1, duration: 1.2, ease: "power2.inOut",
        scrollTrigger: { trigger: s, start: "top 70%" } });
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: "#F4F6F0" }}>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-30"
        style={{ background: "radial-gradient(circle,rgba(143,175,58,0.15),transparent 70%)", transform: "translate(30%,-30%)" }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="sh text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: "#4B5D2A" }}>
            <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
            How It Works
            <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
          </div>
          <h2 className="font-display mb-4 leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#1a2a0a" }}>
            Four Steps to Better Nutrition
          </h2>
          <p className="text-base sm:text-lg font-light leading-relaxed" style={{ color: "rgba(75,93,42,0.6)" }}>
            From first consultation to fresh meals at your door — here&apos;s exactly what happens.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="connector hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px origin-left"
            style={{ background: "linear-gradient(90deg,rgba(233,233,233,0),#8FAF3A 30%,#8FAF3A 70%,rgba(233,233,233,0))" }} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="step group relative z-10 text-center">
                {/* Number circle */}
                <div className="relative mx-auto mb-6 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
                  style={{ background: "#fff", border: `2.5px solid #8FAF3A`,
                    boxShadow: "0 4px 20px rgba(143,175,58,0.15)" }}>
                  <span className="text-xl sm:text-2xl">{step.icon}</span>
                  {/* Step number badge */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ background: step.color }}>
                    {i + 1}
                  </div>
                </div>

                {/* Card */}
                <div className="rounded-2xl p-5 sm:p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg"
                  style={{ background: "#fff", border: "1px solid rgba(175,196,107,0.2)" }}>
                  <div className="text-xs font-bold tracking-widest mb-2" style={{ color: "#AFC46B" }}>{step.num}</div>
                  <h4 className="font-display text-lg sm:text-xl mb-2" style={{ color: "#1a2a0a" }}>{step.title}</h4>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "rgba(75,93,42,0.6)" }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
