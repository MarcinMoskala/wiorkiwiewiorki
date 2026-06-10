"use client";

import ParallaxSection from "../ui/ParallaxSection";

export default function Hero() {
  return (
    <ParallaxSection
      image="/paralax.jpg"
      speed={0.3}
      className=" h-[125%] bg-top"
    >
      <div className="h-[27vh] flex items-center justify-center text-center px-6">

        <div>
          <h1 className="text-4xl md:text-5xl font-bold">
            Wycinka drzew Warszawa
          </h1>

          <p className="mt-4 text-lg text-gray-200">
            sprzedaż drewna kominkowego, usługowe tarcie drewna
          </p>

          <p className="mt-2 text-sm text-gray-300">
            Bezpiecznie, szybko i profesjonalnie
          </p>
        </div>

      </div>
    </ParallaxSection>
  );
}