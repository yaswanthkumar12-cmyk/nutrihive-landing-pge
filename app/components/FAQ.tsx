"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  { q: "How are nutritionists verified on NutriHive?", a: "Every nutritionist undergoes a rigorous verification process including credential checks, license validation, and background screening. We only onboard certified professionals with relevant qualifications and proven track records.", tag: "Trust" },
  { q: "Can I switch my nutritionist?", a: "Absolutely. You can switch your nutritionist at any time from your dashboard. We'll help you find the best match for your goals, preferences, and communication style — no questions asked.", tag: "Flexibility" },
  { q: "How does meal delivery work?", a: "Once your nutritionist creates your diet plan, our kitchen team prepares fresh meals daily based on your plan. Meals are delivered to your door in eco-friendly packaging, typically by 9 AM.", tag: "Delivery" },
  { q: "Is there a free trial available?", a: "Yes! The Pro plan comes with a 7-day free trial. No credit card required to start. You can cancel anytime during the trial period with zero hidden fees.", tag: "Pricing" },
  { q: "What if I have food allergies or dietary restrictions?", a: "Your nutritionist will account for all allergies, intolerances, and dietary preferences during your consultation. Our kitchen team is trained to handle all common allergens safely with separate prep stations.", tag: "Safety" },
  { q: "How often will my diet plan be updated?", a: "Your nutritionist reviews your progress weekly and adjusts your plan as needed. You can also request changes anytime through the app or during your scheduled consultations.", tag: "Plan" },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(s.querySelector(".faq-headline"),
        { y: 50, opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
        {
          y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)",
          duration: 1, ease: "power4.out",
          scrollTrigger: { trigger: s, start: "top 82%" },
        }
      );

      gsap.fromTo(s.querySelector(".faq-sub"),
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.15,
          scrollTrigger: { trigger: s, start: "top 82%" },
        }
      );

      gsap.fromTo(s.querySelector(".faq-cta"),
        { y: 20, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)", delay: 0.3,
          scrollTrigger: { trigger: s, start: "top 82%" },
        }
      );

      gsap.fromTo(s.querySelectorAll(".faq-card"),
        { y: 40, opacity: 0, rotateX: 4 },
        {
          y: 0, opacity: 1, rotateX: 0,
          duration: 0.6, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: s.querySelector(".faq-list"), start: "top 80%" },
        }
      );

      gsap.fromTo(s.querySelector(".faq-deco-1"),
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "elastic.out(1,0.5)", delay: 0.5,
          scrollTrigger: { trigger: s, start: "top 80%" },
        }
      );
      gsap.fromTo(s.querySelector(".faq-deco-2"),
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2, ease: "elastic.out(1,0.5)", delay: 0.7,
          scrollTrigger: { trigger: s, start: "top 80%" },
        }
      );
    }, s);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="faq" className="relative overflow-hidden py-20 sm:py-28 lg:py-36"
      style={{ background: "linear-gradient(165deg, #F4F6F0 0%, #EAF0DE 40%, #F4F6F0 100%)" }}>

      {/* Decorative blobs */}
      <div className="faq-deco-1 absolute -top-20 -right-20 w-72 h-72 sm:w-96 sm:h-96 rounded-full pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle, rgba(143,175,58,0.18), transparent 65%)" }} />
      <div className="faq-deco-2 absolute -bottom-32 -left-32 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full pointer-events-none opacity-30"
        style={{ background: "radial-gradient(circle, rgba(75,93,42,0.12), transparent 65%)" }} />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(75,93,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(75,93,42,1) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start">

          {/* Left column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 xl:top-32">
            <div className="inline-flex items-center gap-2.5 mb-5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: "#8FAF3A" }} />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: "#8FAF3A" }} />
              </span>
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "#4B5D2A" }}>
                Frequently Asked
              </span>
            </div>

            <h2 className="faq-headline font-display mb-5 leading-[1.1]"
              style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", color: "#1a2a0a" }}>
              Got questions?{" "}
              <span className="relative inline-block">
                <span style={{ color: "#4B5D2A" }}>We've got</span>
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 120 8" fill="none">
                  <path d="M1 5.5C20 2 50 1 60 3C70 5 100 3 119 1.5" stroke="#8FAF3A" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>
              <br />answers.
            </h2>

            <p className="faq-sub text-sm sm:text-base font-light leading-relaxed mb-8 max-w-md"
              style={{ color: "rgba(75,93,42,0.55)" }}>
              Everything you need to know before starting your wellness journey with NutriHive.
            </p>

            <button className="faq-cta group relative inline-flex items-center gap-2.5 font-semibold text-sm px-7 py-4 rounded-2xl transition-all duration-300 hover:scale-[1.04] active:scale-[0.98] cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #4B5D2A, #3A4A20)",
                color: "#fff",
                boxShadow: "0 4px 24px rgba(75,93,42,0.25), inset 0 1px 0 rgba(255,255,255,0.1)",
              }}>
              <span className="relative z-10">Contact Support</span>
              <svg className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg, #5A7035, #4B5D2A)" }} />
            </button>

            {/* Stats row */}
            <div className="hidden sm:flex items-center gap-6 mt-10 pt-8" style={{ borderTop: "1px solid rgba(143,175,58,0.15)" }}>
              {[
                { num: "98%", label: "Satisfaction" },
                { num: "2.4k+", label: "Members" },
                { num: "<2h", label: "Response" },
              ].map((s, i) => (
                <div key={i} className="flex-1 text-center">
                  <div className="font-display text-xl font-bold" style={{ color: "#4B5D2A" }}>{s.num}</div>
                  <div className="text-[11px] font-medium uppercase tracking-wider mt-0.5" style={{ color: "rgba(75,93,42,0.4)" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: accordion */}
          <div className="lg:col-span-7">
            <div className="faq-list flex flex-col gap-2.5 sm:gap-3" style={{ perspective: "800px" }}>
              {faqs.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <div key={i}
                    ref={el => { cardRefs.current[i] = el; }}
                    className="faq-card rounded-2xl overflow-hidden transition-all duration-300"
                    style={{
                      background: isOpen
                        ? "linear-gradient(135deg, #ffffff 0%, #fafdf5 100%)"
                        : "#ffffff",
                      border: `1.5px solid ${isOpen ? "rgba(143,175,58,0.35)" : "rgba(175,196,107,0.12)"}`,
                      boxShadow: isOpen
                        ? "0 8px 40px rgba(75,93,42,0.07), 0 1px 3px rgba(75,93,42,0.04)"
                        : "0 1px 3px rgba(75,93,42,0.03)",
                      transform: isOpen ? "scale(1.01)" : "scale(1)",
                    }}>

                    <button
                      className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 lg:px-6 py-4 sm:py-5 text-left transition-colors duration-200 cursor-pointer group"
                      onClick={() => setOpen(isOpen ? null : i)}>

                      {/* Number badge */}
                      <span className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-300"
                        style={{
                          background: isOpen ? "linear-gradient(135deg, #4B5D2A, #3A4A20)" : "rgba(75,93,42,0.06)",
                          color: isOpen ? "#fff" : "rgba(75,93,42,0.45)",
                          boxShadow: isOpen ? "0 2px 8px rgba(75,93,42,0.2)" : "none",
                        }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      {/* Tag pill */}
                      <span className="hidden md:inline-flex flex-shrink-0 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full transition-all duration-300"
                        style={{
                          background: isOpen ? "rgba(143,175,58,0.12)" : "rgba(143,175,58,0.06)",
                          color: isOpen ? "#4B5D2A" : "rgba(75,93,42,0.4)",
                        }}>
                        {faq.tag}
                      </span>

                      {/* Question */}
                      <span className="flex-1 font-semibold text-[13px] sm:text-[15px] leading-snug transition-colors duration-200"
                        style={{ color: isOpen ? "#1a2a0a" : "rgba(26,42,10,0.75)" }}>
                        {faq.q}
                      </span>

                      {/* Toggle icon */}
                      <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-400"
                        style={{
                          background: isOpen ? "rgba(143,175,58,0.15)" : "rgba(75,93,42,0.04)",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}>
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors duration-300"
                          fill="none"
                          stroke={isOpen ? "#4B5D2A" : "rgba(75,93,42,0.3)"}
                          viewBox="0 0 24 24"
                          strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>

                    {/* Answer — CSS grid trick for smooth height */}
                    <div className="grid transition-all duration-400 ease-[cubic-bezier(0.33,1,0.68,1)]"
                      style={{
                        gridTemplateRows: isOpen ? "1fr" : "0fr",
                      }}>
                      <div className="overflow-hidden">
                        <div className="px-4 sm:px-5 lg:px-6 pb-4 sm:pb-5 pl-[3.25rem] sm:pl-[4.25rem] lg:pl-[5.25rem]">
                          <div className="w-8 h-px mb-3 rounded-full" style={{ background: "rgba(143,175,58,0.25)" }} />
                          <p className="text-xs sm:text-sm leading-relaxed"
                            style={{ color: "rgba(75,93,42,0.6)" }}>
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom note */}
            <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2 text-xs sm:text-sm"
              style={{ color: "rgba(75,93,42,0.4)" }}>
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
              </svg>
              Still have questions? We typically respond within 2 hours.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}