import ProjectGallery from "@/components/sections/ProjectGallery";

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