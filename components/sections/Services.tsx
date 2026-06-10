"use client";

import ParallaxSection from "../ui/ParallaxSection";

import { useEffect, useState } from "react";

export default function Services() {
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setOffset(window.scrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <ParallaxSection
            image="/paralax.jpg"
            speed={0.3}
            className=" h-[190%] bg-center"
        >
            <div className="h-[70vh] flex flex-col justify-center px-6 max-w-6xl mx-auto">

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
        </ParallaxSection>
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
