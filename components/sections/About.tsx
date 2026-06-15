
export default function About() {
    return (
        <section className="py-16 px-6 bg-white">

            <div className="max-w-4xl mx-auto">

                {/* nagłówek */}
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
                    O nas
                </h2>

                {/* tekst */}
                <p className="text-gray-700 text-lg leading-relaxed">
                    Zajmujemy się profesjonalną wycinką drzew na terenie Warszawy i okolic.
                    Realizujemy zarówno proste zlecenia, jak i trudne wycinki wymagające
                    doświadczenia oraz specjalistycznego sprzętu.
                </p>

                <p className="text-gray-700 text-lg leading-relaxed mt-4">
                    Pracujemy z ziemi, z podnośnika oraz przy użyciu technik alpinistycznych,
                    dzięki czemu jesteśmy w stanie bezpiecznie usuwać drzewa w pobliżu budynków,
                    ogrodzeń czy linii energetycznych.
                </p>

                <p className="text-gray-700 text-lg leading-relaxed mt-4">
                    Stawiamy na solidnie wykonaną pracę, bezpieczeństwo oraz uczciwe podejście
                    do klienta. Większość naszych zleceń pochodzi z poleceń, co jest dla nas
                    najlepszym potwierdzeniem jakości.
                </p>

                <p className="text-gray-700 text-lg leading-relaxed mt-4">
                    W niektórych wypadkach możliwe jest częściowe rozliczenie drewnem.
                </p>


                {/* bullety */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center">

                    <div className="bg-gray-100 p-5 rounded-xl shadow-sm">
                        <p className="font-semibold text-black md:text-gray-800">
                            ✔ Bezpłatny dojazd i wycena na miejscu
                        </p>
                    </div>

                    <div className="bg-gray-100 p-5 rounded-xl shadow-sm">
                        <p className="font-semibold text-black md:text-gray-800">
                            ✔ Bezpieczna praca w trudnych warunkach
                        </p>
                    </div>

                    <div className="bg-gray-100 p-5 rounded-xl shadow-sm">
                        <p className="font-semibold text-black md:text-gray-800">
                            ✔ Szybka realizacja powierzonych zleceń
                        </p>
                    </div>

                </div>


            </div>

        </section>
    );
}
