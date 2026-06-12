"use client";

import ParallaxSection from "../ui/ParallaxSection";

export default function Services() {
  return (
    <ParallaxSection
      image="/paralax.jpg"
      speed={0.3}
      className="h-[190%] bg-center"
    >
      <div className="min-h-[70vh] flex flex-col justify-center px-6 max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Co robimy
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <ServiceBox 
            title="Wycinka drzew" 
            icon="🌲" 
            href="/projects/tree-cutting"
          />

          <ServiceBox 
            title="Usługowe tarcie drewna i tarcica stolarska" 
            icon="🪚"
            href="/projects/sawmill"
          />

          <ServiceBox 
            title="Usługi stolarskie oraz CNC" 
            icon="🛠️"
            href="/projects/carpentry"
          />

          <ServiceBox 
            title="Drewno kominkowe" 
            icon="🪵"
            href="/projects/firewood"
          />

        </div>

      </div>
    </ParallaxSection>
  );
}

function ServiceBox({ title, icon, href }: { title: string; icon: string; href?: string }) {
    return (
        <a
            href={href || "#"}
            className="
                block
                bg-white/10 
                backdrop-blur 
                p-6 
                rounded-xl 
                text-center 
                hover:bg-white/20 
                transition
                cursor-pointer
                hover:scale-105
            "
        >
            <div className="text-4xl mb-3">
                {icon}
            </div>

            <h3 className="font-semibold text-lg">
                {title}
            </h3>
        </a>
    );
}
