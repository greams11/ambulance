"use client";
import { useEffect, useRef, useState } from "react";

// Fade-in saat elemen masuk layar. Elemen yang sudah terlihat saat load tidak disembunyikan.
export default function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"awal" | "sembunyi" | "tampil">("awal");

  useEffect(() => {
    const el = ref.current!;
    if (el.getBoundingClientRect().top < window.innerHeight) return setState("tampil");
    setState("sembunyi");
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setState("tampil"), io.disconnect()), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`motion-safe:transition motion-safe:duration-700 ${state === "sembunyi" ? "motion-safe:translate-y-6 motion-safe:opacity-0" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
