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
          title: "Zrębkowanie gałęzi i pozostałości",
          description:
`Po wycince oferujemy rozdrobnienie gałęzi i odpadów drzewnych na zrębki.

✔ Szybkie uprzątnięcie miejsca pracy  
✔ Brak konieczności samodzielnej utylizacji  
✔ Możliwość wykorzystania zrębków`,
          image: "/mapleMilling.jpg"
        },

        {
          title: "Szerokie foszty",
          description:
`w ofercie mamy foszty .

✔ Odbiór z posesji  
✔ Transport własnym sprzętem  
✔ Teren pozostawiony czysty`,
          image: "/oakBoard.jpg"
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