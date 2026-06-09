export default function VideoGrid() {
  return (
    <section className="py-10 px-6 bg-gray-100">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* KAFEL 1 */}
        <div className="relative h-60 overflow-hidden rounded-xl group">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
          >
            <source src="/pineCut.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <p className="text-white text-lg font-bold text-center px-2">
              Wycinka i przerób drewna
            </p>
          </div>
        </div>

        {/* KAFEL 2 */}
        <div className="relative h-60 overflow-hidden rounded-xl group">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
          >
            <source src="/bucket.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <p className="text-white text-lg font-bold text-center px-2">
              Prace na wysokości
            </p>
          </div>
        </div>

        {/* KAFEL 3 */}
        <div className="relative h-60 overflow-hidden rounded-xl group">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
          >
            <source src="/poplar.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <p className="text-white text-lg font-bold text-center px-2">
              Bezpieczne wycinki dużych drzew
            </p>
          </div>
        </div>

        {/* KAFEL 4 */}
        <div className="relative h-60 overflow-hidden rounded-xl group">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover group-hover:scale-110 transition-transform"
          >
            <source src="/rope.mp4" type="video/mp4" />
          </video>

          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <p className="text-white text-lg font-bold text-center px-2">
              Prace alpinistyczne
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}
