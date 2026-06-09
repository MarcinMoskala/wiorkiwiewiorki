"use client";
import { useEffect, useState } from "react"
export default function Hero() {

    const [offset, setOffset] = useState(0);

    useEffect(() => {

        const handleScroll = () => {
        setOffset(window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    return (
        <section className="relative object-[center_50%] h-[27vh] text-white overflow-hidden">



      {/* PARALLAX BACKGROUND */}
      <div
        className="absolute left-0 w-full h-[125%] bg-cover bg-center"
        style={{
          backgroundImage: "url('/forest.jpg')",
          transform: `translateY(${offset * - 0.25}px)`
        }}
      />


            <div className="absolute inset-0 bg-black/60"></div>

            <div className="relative z-10 flex items-center justify-center h-full text-center px-6">
                <div>

                    <h1 className="text-4xl md:text-5xl font-bold">
                        Wycinka drzew Warszawa
                    </h1>

                    <p className="mt-4 text-lg text-gray-200">
                        sprzedaż drewna kominkowego, usługowe tarcie drewna, usługi stolarskie
                    </p>
                    <p className="mt-2 text-sm text-gray-300">
                        Bezpiecznie, szybko i profesjonalnie
                    </p>
                </div>
            </div>

        </section>
    );
}
