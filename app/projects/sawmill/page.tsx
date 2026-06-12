import ProjectGallery from "@/components/sections/ProjectGallery";

export default function SawmillPage() {
  return (
    <>
      <ProjectGallery
        title="Usługowe tarcie drewna"
        description="Przerób drewna na foszty oraz inne elementy – precyzyjne i szybkie realizacje."
        video="/wood.mp4"
        images={[
          "/wood1.jpg",
          "/wood2.jpg",
          "/wood3.jpg"
        ]}
      />

      {/* 🔥 SEKCJA FOSZTY */}
      <section className="max-w-5xl mx-auto mt-16 px-6">

        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
          Oszty! Foszty!
        </h2>

        <p className="text-center text-gray-600 mb-8">
          Sprzedaż fosztów na sztuki – różne długości i grubości dostępne od ręki
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          {/* ITEM */}
          <div className="bg-white rounded-xl shadow overflow-hidden text-center">
            <img src="/fost1.jpg" className="w-full h-48 object-cover" />
            <div className="p-4">
              <p className="font-semibold">Foszty 2m</p>
              <p className="text-gray-600 mt-2">Grubość: 5 cm</p>
              <p className="text-green-600 font-bold mt-3">50 zł / szt</p>
            </div>
          </div>

          {/* ITEM */}
          <div className="bg-white rounded-xl shadow overflow-hidden text-center">
            <img src="/fost2.jpg" className="w-full h-48 object-cover" />
            <div className="p-4">
              <p className="font-semibold">Foszty 3m</p>
              <p className="text-gray-600 mt-2">Grubość: 6 cm</p>
              <p className="text-green-600 font-bold mt-3">70 zł / szt</p>
            </div>
          </div>

          {/* ITEM */}
          <div className="bg-white rounded-xl shadow overflow-hidden text-center">
            <img src="/fost3.jpg" className="w-full h-48 object-cover" />
            <div className="p-4">
              <p className="font-semibold">Foszty 4m</p>
              <p className="text-gray-600 mt-2">Grubość: 8 cm</p>
              <p className="text-green-600 font-bold mt-3">100 zł / szt</p>
            </div>
          </div>

        </div>

        {/* 🔥 CTA */}
        <div className="text-center mt-12">
          <p className="text-lg font-semibold mb-4">
            Zamów foszty lub zapytaj o dostępność
          </p>

          <a
            href="tel:+48602552525"
            className="text-2xl font-bold text-green-600 hover:text-green-500 transition"
          >
            📞 602 552 525
          </a>
        </div>

      </section>
    </>
  );
}