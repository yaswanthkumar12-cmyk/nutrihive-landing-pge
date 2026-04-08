"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export default function PageLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.to(loaderRef.current, {
      opacity: 0,
      duration: 0.5,
      delay: 1.2,
      ease: "power2.inOut",
      onComplete: () => {
        if (loaderRef.current) loaderRef.current.style.display = "none";
      },
    });
  }, []);

  return (
    <div ref={loaderRef} id="page-loader">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl overflow-hidden">
          <Image src="/logo.jpg" alt="NutriHive" width={40} height={40} className="object-cover" />
        </div>
        <span className="font-display text-2xl text-white">
          <span className="text-[#8FAF3A]">Nutri</span>Hive
        </span>
      </div>
      <div className="loader-bar">
        <div className="loader-fill" />
      </div>
    </div>
  );
}
