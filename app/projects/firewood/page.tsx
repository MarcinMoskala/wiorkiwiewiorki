
import ProjectGallery from "@/components/sections/ProjectGallery";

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
