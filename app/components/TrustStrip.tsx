"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const items = [
  { icon: "🛡️", label: "FSSAI Compliant" },
  { icon: "🎓", label: "Certified Nutritionists" },
  { icon: "🌱", label: "100% Fresh Ingredients" },
  { icon: "🚚", label: "Same-Day Delivery" },
  { icon: "🔒", label: "Secure Payments" },
  { icon: "⭐", label: "4.9 / 5 Rating" },
];

export default function TrustStrip() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.fromTo(el.querySelectorAll(".ti"),
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 92%" } });
  }, []);

  return (
    <div ref={ref} className="relative overflow-hidden" style={{ background: "#F4F6F0", borderTop: "1px solid rgba(175,196,107,0.25)", borderBottom: "1px solid rgba(175,196,107,0.25)" }}>
      {/* Subtle gradient sides */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: "linear-gradient(90deg,#F4F6F0,transparent)" }} />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: "linear-gradient(-90deg,#F4F6F0,transparent)" }} />

      <div className="max-w-6xl mx-auto px-6 py-5">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
          {items.map((item, i) => (
            <div key={item.label} className="ti flex items-center gap-2.5 group cursor-default">
              <span className="text-base sm:text-lg transition-transform duration-200 group-hover:scale-110">{item.icon}</span>
              <span className="text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-200"
                style={{ color: "rgba(75,93,42,0.65)" }}>
                {item.label}
              </span>
              {i < items.length - 1 && (
                <span className="hidden sm:block w-1 h-1 rounded-full ml-4 sm:ml-8"
                  style={{ background: "rgba(175,196,107,0.5)" }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
