import ParallaxSection from "../ui/ParallaxSection";

export default function Contact() {
  return (
    <ParallaxSection
      image="/paralax.jpg"
      speed={0.3}
      className="h-[180%] top-60 bg-bottom"
    >
      <div className="h-[60vh] flex flex-col justify-center px-6">

        <div className="max-w-4xl mx-auto text-center">

          {/* nagłówek */}
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Kontakt
          </h2>

          <p className="text-gray-300 mb-10">
            Skontaktuj się z nami, aby otrzymać darmową wycenę lub umówić termin.
          </p>

          {/* TELEFON */}
          <div className="mb-10">
            <a
              href="tel:+48602552525"
              className="text-4xl md:text-5xl font-bold text-green-400 hover:text-green-300 transition"
            >
              📞 602 552 525
            </a>
          </div>

          {/* info */}
          <div className="grid md:grid-cols-3 gap-6 text-gray-300">

            <div>
              <p className="font-semibold text-white mb-2">
                Lokalizacja
              </p>
              <p>Warszawa i okolice</p>
            </div>

            <div>
              <p className="font-semibold text-white mb-2">
                Godziny
              </p>
              <p>Pon–Sob: 7:00 – 18:00</p>
            </div>

            <div>
              <p className="font-semibold text-white mb-2">
                Wycena
              </p>
              <p>Darmowa na miejscu</p>
            </div>

          </div>

        </div>

      </div>
    </ParallaxSection>
  );
}