import type { Metadata } from "next";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { createPageMetadata } from "@/app/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Wycinka drzew Warszawa – frezowanie pni i zrębkowanie",
  description:
    "Bezpieczna wycinka drzew w Warszawie i okolicach: metoda alpinistyczna, usuwanie trudnych drzew, frezowanie pni, zrębkowanie gałęzi i wywóz drewna.",
  path: "/projects/tree-cutting",
  image: "/trickyPlaces.jpg",
  keywords: [
    "wycinka drzew metodą alpinistyczną",
    "usuwanie drzew Warszawa",
    "wywóz drewna Warszawa",
  ],
});

export default function TreeCuttingPage() {
  return (
    <ProjectGallery
      title="Wycinka drzew Warszawa – profesjonalna wycinka i frezowanie pni"
      description="Oferujemy profesjonalną wycinkę drzew w Warszawie i okolicach. Bezpieczne usuwanie drzew, frezowanie pni, zrębkowanie gałęzi i wywóz drewna. Szybka realizacja i darmowa wycena."

      items={[
        {
          title: "Wycinka drzewa przy zabudowie",
          description: 
`Realizacja przeprowadzona metodą alpinistyczną w ograniczonej przestrzeni.

✔ Bezpieczne usunięcie dużego drzewa  
✔ Precyzyjna praca przy budynku  
✔ Zabezpieczenie terenu`,
          image: "/trickyPlaces.jpg"
        },

        {
          title: "Zrębkowanie gałęzi i pozostałości",
          description:
`Po wycince oferujemy rozdrobnienie gałęzi i odpadów drzewnych na zrębki.

✔ Szybkie uprzątnięcie miejsca pracy  
✔ Brak konieczności samodzielnej utylizacji  
✔ Możliwość wykorzystania zrębków`,
          image: "/woodChipper.jpg"
        },
        {
          title: "Duże drzewa",
          description:
`Nam nie straszne żadne wyzwania.

Bezpiecznie usuniemy olbrzymie drzewa, nawet w pobliżu domów czy linii energetycznych`,
          image: "/bigOak.jpg"
        },
                {
          title: "Duże martwe drzewa",
          description:
`Tam gdzie inni mówią pas, wchodzimy my i wycinamy.

Bezpiecznie usuniemy nawet martwe drzewa`,
          image: "/bigPoplar.jpg"
        },
        {
          title: "Frezowanie pni",
          description:
`Usuwamy pnie drzew metodą frezowania.

✔ Usunięcie poniżej poziomu gruntu  
✔ Gotowe pod trawnik  
✔ Bez kopania`,
          image: "/stumpRemoval.jpg"
        },
        {
          title: "Wywóz drewna i pozostałości",
          description:
`Zapewniamy transport i wywóz drewna.

✔ Odbiór z posesji  
✔ Transport własnym sprzętem  
✔ Teren pozostawiony czysty`,
          image: "/trailer.jpg"
        }
      ]}

    />
  );
}
