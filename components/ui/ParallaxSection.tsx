"use client";

import { useEffect, useState } from "react";

export default function ParallaxSection({
  children,
  image,
  speed = 0.15,
  className = ""
}: {
  children: React.ReactNode;
  image: string;
  speed?: number;
  className?: string;
}) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative overflow-hidden text-white">

      {/* background */}
      <div
        className={`
          absolute left-0 w-full bg-cover
          ${className}
        `}
        style={{
          backgroundImage: `url(${image})`,
          transform: `translateY(${offset * - speed}px)`
        }}
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* content */}
      <div className="relative z-10">
        {children}
      </div>

    </section>
  );
}