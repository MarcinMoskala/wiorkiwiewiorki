"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

export default function ParallaxSection({
  children,
  image,
  speed = 0.15,
  mobileSpeed = speed * 0.45,
  className = ""
}: {
  children: ReactNode;
  image: string;
  speed?: number;
  mobileSpeed?: number;
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  // The background is extended above and below the section by this many pixels
  // so the image always covers the section, no matter how far the parallax moves.
  const [buffer, setBuffer] = useState(0);

  useEffect(() => {
    let animationFrame = 0;

    const calculateOffset = () => {
      const section = sectionRef.current;

      if (!section) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const sectionCenter = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      const isMobileShaped = window.matchMedia("(max-width: 767px), (orientation: portrait)").matches;
      const activeSpeed = isMobileShaped ? mobileSpeed : speed;
      const movement = (viewportCenter - sectionCenter) * activeSpeed;
      const maxMovement = Math.max(32, window.innerHeight * (isMobileShaped ? 0.14 : 0.28));
      const clampedMovement = Math.max(-maxMovement, Math.min(maxMovement, movement));

      // Keep a little extra padding beyond the max travel so rounding never
      // reveals a gap (black bar) at the top or bottom edge.
      setBuffer(Math.ceil(maxMovement) + 4);
      setOffset(clampedMovement);
      animationFrame = 0;
    };

    const handleViewportChange = () => {
      if (animationFrame) {
        return;
      }

      animationFrame = window.requestAnimationFrame(calculateOffset);
    };

    handleViewportChange();
    window.addEventListener("scroll", handleViewportChange, { passive: true });
    window.addEventListener("resize", handleViewportChange);

    return () => {
      window.removeEventListener("scroll", handleViewportChange);
      window.removeEventListener("resize", handleViewportChange);

      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [mobileSpeed, speed]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden text-white">

      {/* background */}
      <div
        className={`
          absolute left-0 w-full bg-cover will-change-transform
          ${className}
        `}
        style={{
          backgroundImage: `url(${image})`,
          top: `${-buffer}px`,
          height: `calc(100% + ${buffer * 2}px)`,
          transform: `translate3d(0, ${offset}px, 0)`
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