import type { Metadata } from "next";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://wiorkiwiewiorki.pl",
);

export const siteName = "Wiórki Wiewiórki";
export const phoneNumber = "+48602552525";
export const displayPhoneNumber = "602 552 525";
export const serviceArea = "Warszawa i okolice";

export const defaultDescription =
  "Profesjonalna wycinka drzew w Warszawie i okolicach, frezowanie pni, zrębkowanie gałęzi, drewno kominkowe, tarcie drewna oraz usługi stolarskie CNC.";

export const defaultKeywords = [
  "wycinka drzew Warszawa",
  "frezowanie pni Warszawa",
  "zrębkowanie gałęzi",
  "drewno kominkowe Warszawa",
  "tarcie drewna",
  "tarcica stolarska",
  "usługi stolarskie CNC",
  "Wiórki Wiewiórki",
];

export const defaultOpenGraphImage = {
  url: "/paralax.jpg",
  width: 1200,
  height: 630,
  alt: "Wiórki Wiewiórki - wycinka drzew i usługi drewniane w Warszawie",
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
  image = defaultOpenGraphImage.url,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      locale: "pl_PL",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
