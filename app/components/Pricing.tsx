"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Starter", icon: "🌱",
    monthly: "₹999", annual: "₹799",
    badge: null, featured: false,
    cta: "Get Started",
    features: ["1 Consultation/month","Basic Diet Plan","Email Support","Progress Tracking",null,null],
  },
  {
    name: "Pro", icon: "⚡",
    monthly: "₹2,499", annual: "₹1,999",
    badge: "Most Popular", featured: true,
    cta: "Start Free Trial",
    features: ["4 Consultations/month","Personalized Diet Plan","Priority Support","Advanced Tracking","Meal Delivery (5 days)","Plan Adjustments"],
  },
  {
    name: "Elite", icon: "👑",
    monthly: "₹4,999", annual: "₹3,999",
    badge: null, featured: false,
    cta: "Go Elite",
    features: ["Unlimited Consultations","Custom Meal Plans","24/7 Support","Full Analytics","Daily Meal Delivery","Dedicated Nutritionist"],
  },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [annual, setAnnual] = useState(false);

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;
    gsap.fromTo(s.querySelector(".sh"),
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 80%" } });
    gsap.fromTo(s.querySelectorAll(".pc"),
      { y: 64, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, stagger: 0.14, ease: "power3.out",
        scrollTrigger: { trigger: s, start: "top 72%" } });
  }, []);

  return (
    <section ref={sectionRef} id="pricing" className="py-24 sm:py-32 relative overflow-hidden"
      style={{ background: "#E9E9E9" }}>

      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-30"
        style={{ background: "radial-gradient(circle,rgba(143,175,58,0.12),transparent 70%)", transform: "translate(30%,-30%)" }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="sh text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: "#4B5D2A" }}>
            <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
            Pricing
            <span className="w-8 h-0.5 rounded" style={{ background: "#8FAF3A" }} />
          </div>
          <h2 className="font-display mb-4 leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "#1a2a0a" }}>
            Simple, Transparent Pricing
          </h2>
          <p className="text-base sm:text-lg font-light leading-relaxed mb-8" style={{ color: "rgba(75,93,42,0.6)" }}>
            No hidden fees. Cancel anytime. Start with a free trial.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 rounded-full p-1.5"
            style={{ background: "rgba(75,93,42,0.08)", border: "1px solid rgba(175,196,107,0.25)" }}>
            <button onClick={() => setAnnual(false)}
              className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{ background: !annual ? "#4B5D2A" : "transparent", color: !annual ? "#fff" : "rgba(75,93,42,0.6)" }}>
              Monthly
            </button>
            <button onClick={() => setAnnual(true)}
              className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2"
              style={{ background: annual ? "#4B5D2A" : "transparent", color: annual ? "#fff" : "rgba(75,93,42,0.6)" }}>
              Annual
              <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold"
                style={{ background: annual ? "rgba(143,175,58,0.3)" : "rgba(143,175,58,0.2)", color: annual ? "#fff" : "#4B5D2A" }}>
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto items-start">
          {plans.map((plan) => (
            <div key={plan.name}
              className={`pc relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center transition-all duration-300 ${
                plan.featured ? "hover:shadow-2xl" : "hover:-translate-y-1 hover:shadow-xl"
              }`}
              style={{
                background: plan.featured ? "linear-gradient(180deg,#2a3820,#1a2a0a)" : "#fff",
                border: plan.featured ? "1.5px solid rgba(143,175,58,0.4)" : "1px solid rgba(175,196,107,0.2)",
                boxShadow: plan.featured ? "0 24px 64px rgba(0,0,0,0.2)" : "none",
                transform: plan.featured ? "scale(1.04)" : "scale(1)",
              }}>

              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs font-bold px-5 py-1.5 rounded-full uppercase tracking-wide"
                  style={{ background: "linear-gradient(135deg,#8FAF3A,#AFC46B)", color: "#1A1F16" }}>
                  {plan.badge}
                </div>
              )}

              <div className="text-3xl mb-3">{plan.icon}</div>
              <div className="font-display text-xl mb-1" style={{ color: plan.featured ? "#fff" : "#1a2a0a" }}>{plan.name}</div>

              <div className="font-display mb-1 leading-none" style={{ fontSize: "clamp(2.2rem,4vw,2.8rem)", color: plan.featured ? "#8FAF3A" : "#4B5D2A" }}>
                {annual ? plan.annual : plan.monthly}
              </div>
              <div className="text-xs mb-7" style={{ color: plan.featured ? "rgba(244,246,240,0.4)" : "rgba(75,93,42,0.4)" }}>
                per month{annual ? " · billed annually" : ""}
              </div>

              <div className="flex flex-col gap-3 mb-7 text-left">
                {plan.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm">
                    {f ? (
                      <>
                        <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] flex-shrink-0"
                          style={{ background: plan.featured ? "rgba(143,175,58,0.2)" : "rgba(143,175,58,0.12)", color: "#8FAF3A" }}>✓</span>
                        <span style={{ color: plan.featured ? "rgba(244,246,240,0.8)" : "rgba(75,93,42,0.75)" }}>{f}</span>
                      </>
                    ) : (
                      <>
                        <span className="w-4 h-4 flex-shrink-0 text-center" style={{ color: "rgba(75,93,42,0.2)" }}>—</span>
                        <span style={{ color: "rgba(75,93,42,0.25)" }}>Not included</span>
                      </>
                    )}
                  </div>
                ))}
              </div>

              <button className="w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 relative overflow-hidden group"
                style={{
                  background: plan.featured ? "linear-gradient(135deg,#8FAF3A,#AFC46B)" : "transparent",
                  border: plan.featured ? "none" : "2px solid #4B5D2A",
                  color: plan.featured ? "#1A1F16" : "#4B5D2A",
                  boxShadow: plan.featured ? "0 4px 20px rgba(143,175,58,0.4)" : "none",
                }}>
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                <span className="relative">{plan.cta}</span>
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs mt-8" style={{ color: "rgba(75,93,42,0.4)" }}>
          All plans include a 7-day free trial · No credit card required · Cancel anytime
        </p>
      </div>
    </section>
  );
}
