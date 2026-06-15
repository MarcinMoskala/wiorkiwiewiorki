import type { Metadata } from "next";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { createPageMetadata } from "@/app/seo";

export const metadata: Metadata = createPageMetadata({
    title: "Tarcie drewna Warszawa – foszty i tarcica stolarska",
    description:
        "Usługowe tarcie drewna w Warszawie i okolicach, przecieranie pni trakiem spalinowym, sprzedaż szerokich fosztów oraz tarcicy stolarskiej z transportem.",
    path: "/projects/sawmill",
    image: "/oakMilling.jpg",
    keywords: [
        "tarcie drewna Warszawa",
        "przecieranie drewna",
        "foszty Warszawa",
        "tarcica stolarska",
    ],
});

export default function SawmillPage() {
    return (
        <ProjectGallery
            title="Tarcie drewna oraz sprzedaż fosztów"
            description="usługi tarcie drewna i sprzedaż tarcicy stolarskiej."

            items={[
                {
                    title: "Przecieranie drewna klienta trakiem z piły spalinowej",
                    description:
                        `To rozwiązanie pozwala ciąć dowolnie grube drzewa.

✔ Własne foszty  
✔ Precyzyjne cięcie bez ryzyka zniszczenia cennego materiału  
✔ Brak konieczności organizaowania drogiego transportu HDS`,
                    image: "/oakMilling.jpg"
                },

                {
                    title: "Zapewniamy transport",
                    description:
                        `Możliwy jest transport zakupionej tarcicy.`,
                    image: "/oakBoard.jpg"
                },

                {
                    title: "Szerokie foszty",
                    description:
                        `w ofercie mamy foszty o szerokości do 130cm (w najszerszym punkcie).

✔ możliwość sprzedaży na sztuki`,
                    image: "/mapleMilling.jpg"
                },

                {
                    title: "Sprzedaż fosztów",
                    description:
                        `U nas nic się nie marnuje.

Niektóre drzewa z wycinek spokonie nadają się do wykorzystania w celach hobbistycznych i nie tylko.
w naszej ofercie można znaleźć większość gatunków krajowych drzew zapraszamy do kontaktu telefonicznego w celu zapoznania się z aktualną ofertą`,
                    image: "/boards.jpg"
                }
            ]}

        />
    );
}