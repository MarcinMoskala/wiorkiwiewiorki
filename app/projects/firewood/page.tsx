import type { Metadata } from "next";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { createPageMetadata } from "@/app/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Drewno kominkowe Warszawa – sezonowane drewno opałowe",
  description:
    "Sprzedaż drewna kominkowego w Warszawie: sezonowane drewno opałowe, drewno do wędzenia i kominka, transport na terenie Warszawy i okolic.",
  path: "/projects/firewood",
  image: "/firewood.jpg",
  keywords: [
    "drewno opałowe Warszawa",
    "sezonowane drewno kominkowe",
    "drewno do wędzenia Warszawa",
  ],
});

export default function FirewoodPage() {
  return (
    <ProjectGallery
      title="Drewno kominkowe"
      description="Oferujemy wysokiej jakości drewno kominkowe – suche, przygotowane i gotowe do użycia."

            items={[
                {
                    title: "Drewno do celów opałowych, wędzenia i do kominka",
                    description:
                        `Drewno z warszawskich wycinek.

                        ✔ Szeroki gatunków drewna
                        ✔ miękkie, twarde, owocowe `,
                    image: "/firewood.jpg"
                },
                {
                    title: "Porąbane drewno",
                    description:
                        `Drewno suche i gotowe do palenia.
 
                        ✔ sezonowane min 2 lata
                        ✔ cena za metr układanego mixu twardych gatunków około 400zł z transportem na terenie Warszawy
                        ✔ minimalne zamówienie 2 metry sześcienne`,
                    image: "/dryWood.jpg"
                }
            ]}

        />
    );
}
