"use client";
import { useEffect, useRef, useState } from "react";

// Fade-in saat elemen masuk layar. Elemen yang sudah terlihat saat load tidak disembunyikan.
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"awal" | "sembunyi" | "tampil">("awal");

  useEffect(() => {
    const el = ref.current!;
    if (el.getBoundingClientRect().top < window.innerHeight) return setState("tampil");
    setState("sembunyi");
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setState("tampil"), io.disconnect()), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`motion-safe:transition motion-safe:duration-500 ${state === "sembunyi" ? "motion-safe:translate-y-5 motion-safe:opacity-0" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
