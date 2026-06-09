"use client";

import { useEffect, useState } from "react";

export default function ServicesParallax() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-[70vh] overflow-hidden text-white">

      {/* background parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center -top-20 left-0 w-full h-[125%] bg-cover"
        style={{
          backgroundImage: "url('/paralax.jpg')",
          transform: `translateY(${offset * - 0.25}px)`
        }}
      />

      {/* overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* content */}
      <div className="relative z-10 max-w-6xl mx-auto h-full flex flex-col justify-center px-6">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Co robimy
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <ServiceBox title="Wycinka drzew" icon="🌲" />
          <ServiceBox title="Prace na wysokości" icon="🪢" />
          <ServiceBox title="Trudne wycinki" icon="⚠️" />
          <ServiceBox title="Drewno kominkowe" icon="🔥" />

        </div>

      </div>

    </section>
  );
}

function ServiceBox({ title, icon }: { title: string; icon: string }) {
  return (
    <div className="
      bg-white/10 
      backdrop-blur 
      p-6 
      rounded-xl 
      text-center 
      hover:bg-white/20 
      transition
    ">

      <div className="text-4xl mb-3">
        {icon}
      </div>

      <h3 className="font-semibold text-lg">
        {title}
      </h3>

    </div>
  );
}
