"use client";

import VideoCard from "@/components/ui/VideoCard";

export default function VideoGrid() {
  return (
    <section className="py-10 px-6 bg-gray-100">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <VideoCard
          src="/pineCut.mp4"
          poster="/pineCutPoster.jpg"
          title="Wycinka i przerób drewna"
          href="/projects/tree-cutting"
        />

        <VideoCard
          src="/bucket.mp4"
          poster="/bucketPoster.jpg"
          title="Prace na wysokości"
          href="/projects/tree-cutting"
        />

        <VideoCard
          src="/poplar.mp4"
          poster="/poplarPoster.jpg"
          title="Bezpieczne wycinki dużych drzew"
          href="/projects/tree-cutting"
        />

        <VideoCard
          src="/rope.mp4"
          poster="/ropePoster.jpg"
          title="Prace alpinistyczne"
          href="/projects/tree-cutting"
        />

      </div>

    </section>
  );
}