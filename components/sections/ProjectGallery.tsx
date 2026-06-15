"use client";

import { useState } from "react";

import Link from "next/link";

type Item = {
    title: string;
    description: string;
    image: string;
};

type ProcessImages = {
    before: string;
    after: string;
};

export default function ProjectGallery({
    title,
    description,
    items = [],
    processImages
}: {
    title: string;
    description: string;
    items: Item[];
    processImages?: ProcessImages;
}) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    return (

        <main className="relative min-h-screen overflow-hidden">

            {/* 🐿️ BACKGROUND PATTERN */}

            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: "url('/logoSmall.png')",
                    backgroundSize: "80px 80px",
                    backgroundPosition: "20px 40px",
                    opacity: 0.8
                }}
            />


            {/* ✅ OVERLAY (żeby było czytelne) */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 to-gray-100/95" />

            {/* ✅ CONTENT MUSI BYĆ NAD TŁEM */}
            <div className="relative z-10">

                {/* HEADER */}
                <div className="sticky top-0 bg-white shadow z-20">
                    <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

                        <Link href="/">
                            <img
                                src="/logoBig.png"
                                alt="logo"
                                className="h-10 md:h-12 cursor-pointer"
                            />
                        </Link>

                        <Link href="/" className="text-sm text-gray-600 hover:text-black">
                            ← Strona główna
                        </Link>

                    </div>
                </div>

                {/* CONTENT */}
                <div className="py-16 px-6">
                    <div className="max-w-6xl mx-auto">

                        {/* HEADER */}
                        <div className="text-center mb-16">
                            <h1 className="text-3xl md:text-4xl font-bold text-black">
                                {title}
                            </h1>

                            <p className="mt-4 text-gray-600">
                                {description}
                            </p>
                        </div>

                        {/* CASE STUDY */}
                        <div className="space-y-20">

                            {items.map((item, i) => (
                                <div
                                    key={i}
                                    className="grid md:grid-cols-2 gap-10 items-center"
                                >

                                    {/* IMAGE */}
                                    <div className="rounded-xl overflow-hidden shadow-lg">

                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            onClick={() => setSelectedImage(item.image)}
                                            className="w-full h-[320px] object-contain md:object-cover hover:scale-105 transition duration-500 cursor-pointer"
                                        />
                                    </div>

                                    {/* TEXT */}
                                    <div>
                                        <h3 className="text-2xl font-bold mb-4 text-black">
                                            {item.title}
                                        </h3>

                                        <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>

                                </div>
                            ))}

                        </div>

                    </div>

                    <footer className="bg-gray-900 text-white py-8 px-6 mt-32 ">

                        <div className="max-w-4xl mx-auto text-center">

                            <h2 className="text-2xl md:text-3xl font-bold mb-4">
                                Skontaktuj się z nami
                            </h2>

                            <p className="text-gray-300 mb-6">
                                Masz pytania lub chcesz wycenę? Zadzwoń – chętnie doradzimy
                            </p>

                            {/* 📞 TELEFON */}
                            <a
                                href="tel:+48602552525"
                                className="inline-block text-2xl md:text-3xl font-bold text-green-400 hover:text-green-300 transition"
                            >
                                📞 602 552 525
                            </a>

                            {/* DODATKOWA INFO */}
                            <p className="mt-6 text-sm text-gray-400">
                                Działamy na terenie Warszawy i okolic
                            </p>

                        </div>
                    </footer>
                </div>

            </div>
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                    onClick={() => setSelectedImage(null)}
                >
                    <img
                        src={selectedImage}
                        className="max-w-[95%] max-h-[90%] rounded-xl shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    />

                    <button
                        className="absolute top-6 right-6 text-white text-3xl"
                        onClick={() => setSelectedImage(null)}
                    >
                        ✕
                    </button>
                </div>
            )}
        </main>
    );
}