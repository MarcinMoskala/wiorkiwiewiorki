
"use client";

import ParallaxSection from "../ui/ParallaxSection";

export default function Hero() {
  return (
    <ParallaxSection
      image="/paralax.jpg"
      speed={0.3}
      mobileSpeed={0.12}
      className="bg-top"
    >
      <div className="min-h-[40vh] md:min-h-[27vh] flex items-center justify-center px-6 py-8">

        {/* 🔥 GŁÓWNY UKŁAD */}
        <div className="flex flex-col md:flex-row items-center gap-6">

          {/* 🔥 LOGO */}
          <div className="bg-white/80 backdrop-blur-md p-3 rounded-xl shadow-lg flex-shrink-0">
            <img 
              src="/logoBig.png" 
              alt="logo"
              className="h-14 md:h-20"
            />
          </div>

          {/* 🔥 TEKST */}
          <div className="text-center md:text-left">

            <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
              Wycinka drzew Warszawa i okolice
            </h1>

            <p className="mt-4 text-lg text-gray-200">
              sprzedaż drewna kominkowego, usługowe tarcie drewna, usługi CNC i stolarskie
            </p>

          </div>

        </div>

      </div>
    </ParallaxSection>
  );
}
