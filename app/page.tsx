import Hero from "../components/sections/Hero";
import VideoGrid from "../components/ui/VideoGrid";
import Services from "@/components/sections/Services";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import {
  absoluteUrl,
  defaultDescription,
  displayPhoneNumber,
  phoneNumber,
  serviceArea,
  siteName,
} from "./seo";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteName,
  url: absoluteUrl("/"),
  image: absoluteUrl("/logoBig.png"),
  description: defaultDescription,
  telephone: phoneNumber,
  areaServed: serviceArea,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Warszawa",
    addressCountry: "PL",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "07:00",
      closes: "18:00",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: displayPhoneNumber,
    contactType: "customer service",
    areaServed: "PL",
    availableLanguage: "pl",
  },
  makesOffer: [
    "Wycinka drzew",
    "Frezowanie pni",
    "Zrębkowanie gałęzi",
    "Drewno kominkowe",
    "Tarcie drewna",
    "Usługi stolarskie CNC",
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <Hero />
      <VideoGrid />
      <Services />
      <About />
      <Contact />
    </main>
  );
}
