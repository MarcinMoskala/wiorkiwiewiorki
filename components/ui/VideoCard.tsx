"use client";

import Link from "next/link";

type Props = {
  src: string;
  poster: string;
  title: string;
  href: string;
};

export default function VideoCard({ src, poster, title, href }: Props) {
  return (
    <Link href={href}>
      <div className="relative h-60 overflow-hidden rounded-xl group cursor-pointer">

        <video
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        >
          <source src={src} type="video/mp4" />
        </video>

        {/* overlay */}
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center group-hover:bg-black/30 transition">

          <p className="text-white text-lg font-bold text-center px-2">
            {title}
          </p>

        </div>

      </div>
    </Link>
  );
}