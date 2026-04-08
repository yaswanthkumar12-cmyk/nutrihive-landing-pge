"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { gsap } from "gsap";

const NAV_LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#features",     label: "Features" },
  { href: "#pricing",      label: "Pricing" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#faq",          label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  const navRef     = useRef<HTMLElement>(null);
  const logoRef    = useRef<HTMLAnchorElement>(null);
  const linksRef   = useRef<HTMLDivElement>(null);
  const ctaRef     = useRef<HTMLDivElement>(null);
  const mobileRef  = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const itemsRef   = useRef<HTMLDivElement>(null);
  const bar1       = useRef<HTMLSpanElement>(null);
  const bar2       = useRef<HTMLSpanElement>(null);
  const bar3       = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    setDark(mq.matches);
    const h = (e: MediaQueryListEvent) => setDark(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.0 });
    tl.fromTo(navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
    )
    .fromTo(logoRef.current,
      { x: -30, opacity: 0, scale: 0.9 },
      { x: 0, opacity: 1, scale: 1, duration: 0.7, ease: "back.out(1.7)" },
      "-=0.6"
    )
    .fromTo(
      linksRef.current?.querySelectorAll(".nlb") ?? [],
      { y: -16, opacity: 0, filter: "blur(6px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, stagger: 0.07, ease: "power3.out" },
      "-=0.45"
    )
    .fromTo(ctaRef.current,
      { x: 30, opacity: 0, scale: 0.95 },
      { x: 0, opacity: 1, scale: 1, duration: 0.65, ease: "back.out(1.7)" },
      "-=0.5"
    );
  }, []);

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    setScrolled(y > 50);
    setScrollProgress(total > 0 ? y / total : 0);

    let cur = "";
    for (const l of NAV_LINKS) {
      const el = document.getElementById(l.href.replace("#", ""));
      if (el && y >= el.offsetTop - 180) cur = l.href.replace("#", "");
    }
    setActiveSection(cur);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const menu = mobileRef.current;
    const overlay = overlayRef.current;
    const items = itemsRef.current?.querySelectorAll(".mi");
    const footer = mobileRef.current?.querySelector(".mobile-footer");
    if (!menu || !overlay) return;

    if (menuOpen) {
      gsap.set(menu, { display: "flex" });
      gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
      gsap.fromTo(menu, { x: "105%" }, { x: "0%", duration: 0.55, ease: "power4.out" });
      if (items?.length) gsap.fromTo(items, { x: 40, opacity: 0, filter: "blur(8px)" }, { x: 0, opacity: 1, filter: "blur(0px)", duration: 0.45, stagger: 0.07, ease: "power3.out", delay: 0.2 });
      if (footer) gsap.fromTo(footer, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out", delay: 0.55 });
    } else {
      gsap.to(menu, { x: "105%", duration: 0.38, ease: "power3.in", onComplete() { gsap.set(menu, { display: "none" }); } });
      gsap.to(overlay, { opacity: 0, duration: 0.32, ease: "power2.in" });
    }
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      gsap.to(bar1.current, { rotate: 45, y: 8, duration: 0.35, ease: "power2.inOut" });
      gsap.to(bar2.current, { opacity: 0, scaleX: 0, duration: 0.2, ease: "power2.in" });
      gsap.to(bar3.current, { rotate: -45, y: -8, duration: 0.35, ease: "power2.inOut" });
    } else {
      gsap.to(bar1.current, { rotate: 0, y: 0, duration: 0.35, ease: "power2.inOut" });
      gsap.to(bar2.current, { opacity: 1, scaleX: 1, duration: 0.35, ease: "power2.inOut" });
      gsap.to(bar3.current, { rotate: 0, y: 0, duration: 0.35, ease: "power2.inOut" });
    }
  }, [menuOpen]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, menuOpen ? 420 : 0);
  };

  const onDark = !scrolled;
  const textMain = onDark ? "#F4F6F0" : (dark ? "#F4F6F0" : "#3A4A20");
  const textMuted = onDark ? "rgba(244,246,240,0.6)" : (dark ? "rgba(244,246,240,0.5)" : "rgba(58,74,32,0.55)");
  const navBg = scrolled
    ? (dark ? "rgba(18,24,12,0.88)" : "rgba(244,246,240,0.88)")
    : "transparent";

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 h-[2.5px] z-[9999] pointer-events-none"
        style={{
          width: `${scrollProgress * 100}%`,
          background: "linear-gradient(90deg, #3A4A20, #6B8E23, #8FAF3A, #AFC46B)",
          boxShadow: scrollProgress > 0.01
            ? "0 0 12px rgba(143,175,58,0.6), 0 0 4px rgba(143,175,58,0.3)"
            : "none",
          transition: "width 0.06s linear, box-shadow 0.3s ease",
          borderRadius: "0 2px 2px 0",
        }}
      />

      {/* Main Nav */}
      <nav
        ref={navRef}
        role="navigation"
        aria-label="Main navigation"
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          paddingTop: scrolled ? "10px" : "20px",
          paddingBottom: scrolled ? "10px" : "20px",
          background: navBg,
          backdropFilter: scrolled ? "blur(28px) saturate(200%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(28px) saturate(200%)" : "none",
          borderBottom: scrolled
            ? `1px solid ${dark ? "rgba(143,175,58,0.1)" : "rgba(175,196,107,0.18)"}`
            : "none",
          boxShadow: scrolled
            ? (dark
              ? "0 4px 40px rgba(0,0,0,0.4), inset 0 -1px 0 rgba(143,175,58,0.06)"
              : "0 4px 32px rgba(75,93,42,0.06), inset 0 -1px 0 rgba(175,196,107,0.1)")
            : "none",
          transition: "padding 0.4s cubic-bezier(0.4,0,0.2,1), background 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between">
          {/* Logo */}
          <a
            ref={logoRef}
            href="#"
            className="flex items-center gap-3 flex-shrink-0 select-none group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="NutriHive home"
          >
            <div
              className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-2xl overflow-hidden flex-shrink-0"
              style={{
                boxShadow: "0 0 0 2px rgba(143,175,58,0.3), 0 4px 12px rgba(75,93,42,0.2)",
                transition: "box-shadow 0.3s ease, transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 2px rgba(143,175,58,0.5), 0 6px 20px rgba(75,93,42,0.3)";
                (e.currentTarget as HTMLElement).style.transform = "scale(1.08) rotate(3deg)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 0 0 2px rgba(143,175,58,0.3), 0 4px 12px rgba(75,93,42,0.2)";
                (e.currentTarget as HTMLElement).style.transform = "scale(1) rotate(0deg)";
              }}
            >
              <Image src="/logo.jpg" alt="NutriHive" fill sizes="44px" className="object-cover" priority />
            </div>
            <span className="font-display text-[1.25rem] sm:text-[1.35rem] leading-none tracking-tight">
              <span
                style={{
                  color: textMain,
                  transition: "color 0.4s ease",
                }}
              >
                Nutri
              </span>
              <span
                className="text-[#8FAF3A]"
                style={{
                  textShadow: "0 0 20px rgba(143,175,58,0.3)",
                }}
              >
                Hive
              </span>
            </span>
          </a>

          {/* Desktop Links */}
          <div ref={linksRef} className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const isActive = activeSection === id;
              const isHovered = hoveredLink === id;
              return (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  onMouseEnter={() => setHoveredLink(id)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="nlb relative flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[13.5px] font-medium tracking-[0.01em] group"
                  style={{
                    color: isActive ? "#8FAF3A" : isHovered ? (dark ? "#E8EDD8" : "#3A4A20") : textMuted,
                    transition: "color 0.25s ease",
                  }}
                >
                  {/* Hover background */}
                  <span
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: isActive
                        ? (dark ? "rgba(143,175,58,0.12)" : "rgba(143,175,58,0.08)")
                        : isHovered
                          ? (onDark ? "rgba(255,255,255,0.08)" : "rgba(143,175,58,0.06)")
                          : "transparent",
                      transition: "background 0.25s ease",
                      boxShadow: isActive ? (dark ? "inset 0 0 0 1px rgba(143,175,58,0.15)" : "inset 0 0 0 1px rgba(143,175,58,0.12)") : "none",
                    }}
                  />
                  <span className="relative z-10">{link.label}</span>
                  {/* Active dot */}
                  {isActive && (
                    <span
                      className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-[#8FAF3A]"
                      style={{
                        width: isHovered ? "20px" : "14px",
                        transition: "width 0.3s cubic-bezier(0.4,0,0.2,1)",
                        boxShadow: "0 0 8px rgba(143,175,58,0.5)",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div ref={ctaRef} className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {/* Theme Toggle */}
            <button
              onClick={() => setDark((d) => !d)}
              className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
              style={{
                color: textMuted,
                background: scrolled ? (dark ? "rgba(255,255,255,0.05)" : "rgba(75,93,42,0.04)") : "transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = dark ? "rgba(255,255,255,0.1)" : "rgba(75,93,42,0.08)";
                (e.currentTarget as HTMLElement).style.color = dark ? "#F4F6F0" : "#3A4A20";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = scrolled ? (dark ? "rgba(255,255,255,0.05)" : "rgba(75,93,42,0.04)") : "transparent";
                (e.currentTarget as HTMLElement).style.color = textMuted;
              }}
              aria-label="Toggle dark mode"
            >
              {dark ? (
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" strokeWidth={1.8} />
                  <path strokeLinecap="round" strokeWidth={1.8} d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              ) : (
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              )}
            </button>

            {/* Sign In */}
            <button
              className="text-[13.5px] font-medium px-4 py-2.5 rounded-xl transition-all duration-300"
              style={{ color: textMuted }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = dark ? "#F4F6F0" : "#3A4A20";
                (e.currentTarget as HTMLElement).style.background = dark ? "rgba(255,255,255,0.06)" : "rgba(75,93,42,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = textMuted;
                (e.currentTarget as HTMLElement).style.background = "transparent";
              }}
            >
              Sign In
            </button>

            {/* Get Started */}
            <button
              className="relative overflow-hidden flex items-center gap-2 text-[13.5px] font-semibold text-white px-5 py-3 rounded-full group"
              style={{
                background: "linear-gradient(135deg, #3A4A20 0%, #526B2D 50%, #6B8E23 100%)",
                backgroundSize: "200% 200%",
                boxShadow: "0 3px 16px rgba(75,93,42,0.35), inset 0 1px 0 rgba(255,255,255,0.12)",
                transition: "box-shadow 0.3s ease, transform 0.2s ease, background-position 0.5s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.boxShadow = "0 8px 28px rgba(75,93,42,0.45), inset 0 1px 0 rgba(255,255,255,0.15)";
                el.style.transform = "translateY(-2px) scale(1.02)";
                el.style.backgroundPosition = "100% 100%";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.boxShadow = "0 3px 16px rgba(75,93,42,0.35), inset 0 1px 0 rgba(255,255,255,0.12)";
                el.style.transform = "translateY(0) scale(1)";
                el.style.backgroundPosition = "0% 0%";
              }}
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-800 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none" />
              <span className="relative">Get Started</span>
              <svg
                className="w-4 h-4 relative transition-transform duration-300 group-hover:translate-x-1"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center gap-2.5">
            {/* Mobile Theme Toggle */}
            <button
              onClick={() => setDark((d) => !d)}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
              style={{
                color: textMuted,
                background: scrolled ? (dark ? "rgba(255,255,255,0.06)" : "rgba(75,93,42,0.05)") : "rgba(255,255,255,0.08)",
              }}
              aria-label="Toggle dark mode"
            >
              {dark ? (
                <svg className="w-[17px] h-[17px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" strokeWidth={1.8} />
                  <path strokeLinecap="round" strokeWidth={1.8} d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              ) : (
                <svg className="w-[17px] h-[17px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                </svg>
              )}
            </button>

            {/* Hamburger */}
            <button
              className="w-11 h-11 flex flex-col items-center justify-center gap-[6px] rounded-2xl transition-all duration-300"
              style={{
                background: menuOpen
                  ? "rgba(143,175,58,0.15)"
                  : scrolled
                    ? (dark ? "rgba(255,255,255,0.07)" : "rgba(75,93,42,0.06)")
                    : "rgba(255,255,255,0.1)",
                boxShadow: menuOpen ? "0 0 0 1.5px rgba(143,175,58,0.3)" : "none",
              }}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                ref={bar1}
                className="block w-[20px] h-[2px] rounded-full origin-center"
                style={{
                  background: scrolled || menuOpen ? (dark ? "#F4F6F0" : "#3A4A20") : "#F4F6F0",
                  transition: "background 0.3s ease",
                }}
              />
              <span
                ref={bar2}
                className="block w-[20px] h-[2px] rounded-full origin-center"
                style={{
                  background: scrolled || menuOpen ? (dark ? "#F4F6F0" : "#3A4A20") : "#F4F6F0",
                  transition: "background 0.3s ease",
                }}
              />
              <span
                ref={bar3}
                className="block w-[20px] h-[2px] rounded-full origin-center"
                style={{
                  background: scrolled || menuOpen ? (dark ? "#F4F6F0" : "#3A4A20") : "#F4F6F0",
                  transition: "background 0.3s ease",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] lg:hidden"
        style={{
          background: "rgba(8,12,5,0.65)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          opacity: 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transition: "pointer-events 0s",
        }}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <div
        ref={mobileRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="fixed top-0 right-0 bottom-0 z-[70] lg:hidden w-[88vw] max-w-[380px] flex flex-col"
        style={{
          display: "none",
          background: dark
            ? "linear-gradient(180deg, #141a0e 0%, #0f140a 100%)"
            : "linear-gradient(180deg, #FAFCF5 0%, #F4F6F0 100%)",
          boxShadow: "-16px 0 56px rgba(0,0,0,0.25)",
        }}
      >
        {/* Drawer Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{
            borderBottom: `1px solid ${dark ? "rgba(143,175,58,0.1)" : "rgba(175,196,107,0.15)"}`,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="relative w-9 h-9 rounded-xl overflow-hidden"
              style={{
                boxShadow: "0 0 0 2px rgba(143,175,58,0.3), 0 2px 8px rgba(75,93,42,0.15)",
              }}
            >
              <Image src="/logo.jpg" alt="NutriHive" fill sizes="36px" className="object-cover" />
            </div>
            <span className="font-display text-[1.15rem] tracking-tight">
              <span style={{ color: dark ? "#F4F6F0" : "#3A4A20" }}>Nutri</span>
              <span className="text-[#8FAF3A]">Hive</span>
            </span>
          </div>
          <button
            onClick={() => setMenuOpen(false)}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
            style={{
              background: dark ? "rgba(255,255,255,0.06)" : "rgba(75,93,42,0.06)",
              color: dark ? "#F4F6F0" : "#3A4A20",
            }}
            aria-label="Close menu"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Links */}
        <div ref={itemsRef} className="flex flex-col px-4 pt-6 pb-4 gap-1 flex-1 overflow-y-auto">
          {NAV_LINKS.map((link, index) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="mi flex items-center justify-between w-full px-5 py-4 rounded-2xl text-left transition-all duration-300 group"
                style={{
                  background: isActive
                    ? (dark ? "rgba(143,175,58,0.1)" : "rgba(143,175,58,0.08)")
                    : "transparent",
                  borderLeft: `3px solid ${isActive ? "#8FAF3A" : "transparent"}`,
                  boxShadow: isActive
                    ? (dark ? "inset 0 0 0 1px rgba(143,175,58,0.12)" : "inset 0 0 0 1px rgba(143,175,58,0.1)")
                    : "none",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.background = dark ? "rgba(255,255,255,0.04)" : "rgba(75,93,42,0.04)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }
                }}
              >
                <div className="flex items-center gap-3">
                  {/* Link number indicator */}
                  <span
                    className="text-[11px] font-mono font-bold w-5 h-5 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      color: isActive ? "#8FAF3A" : (dark ? "rgba(244,246,240,0.2)" : "rgba(75,93,42,0.2)"),
                      background: isActive ? "rgba(143,175,58,0.12)" : "transparent",
                      transition: "all 0.25s ease",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="font-display text-[1.05rem] tracking-tight"
                    style={{
                      color: isActive ? "#8FAF3A" : (dark ? "rgba(244,246,240,0.65)" : "rgba(58,74,32,0.65)"),
                      transition: "color 0.25s ease",
                    }}
                  >
                    {link.label}
                  </span>
                </div>
                <svg
                  className="w-4 h-4 opacity-20 group-hover:opacity-50 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0"
                  style={{ color: dark ? "#F4F6F0" : "#3A4A20" }}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            );
          })}
        </div>

        {/* Drawer Footer */}
        <div
          className="mobile-footer px-5 pb-8 pt-5 flex flex-col gap-3.5"
          style={{
            borderTop: `1px solid ${dark ? "rgba(143,175,58,0.08)" : "rgba(175,196,107,0.12)"}`,
            background: dark ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.4)",
          }}
        >
          <button
            className="mi w-full py-3.5 rounded-2xl text-[14px] font-semibold transition-all duration-300"
            style={{
              border: `1.5px solid ${dark ? "rgba(143,175,58,0.3)" : "rgba(75,93,42,0.25)"}`,
              color: dark ? "#8FAF3A" : "#3A4A20",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = dark ? "rgba(143,175,58,0.08)" : "rgba(75,93,42,0.05)";
              (e.currentTarget as HTMLElement).style.borderColor = dark ? "rgba(143,175,58,0.5)" : "rgba(75,93,42,0.4)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.borderColor = dark ? "rgba(143,175,58,0.3)" : "rgba(75,93,42,0.25)";
            }}
          >
            Sign In
          </button>
          <button
            className="mi relative overflow-hidden w-full py-3.5 rounded-2xl text-[14px] font-semibold text-white group"
            style={{
              background: "linear-gradient(135deg, #3A4A20 0%, #526B2D 50%, #6B8E23 100%)",
              boxShadow: "0 4px 20px rgba(75,93,42,0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-800 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none" />
            <span className="relative flex items-center justify-center gap-2">
              Get Started Free
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
          <p
            className="text-center text-[11px] pt-1"
            style={{
              color: dark ? "rgba(244,246,240,0.22)" : "rgba(58,74,32,0.3)",
              letterSpacing: "0.02em",
            }}
          >
            No credit card required · Cancel anytime
          </p>
        </div>
      </div>
    </>
  );
}