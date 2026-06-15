import type { Metadata } from "next";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { createPageMetadata } from "@/app/seo";

export const metadata: Metadata = createPageMetadata({
    title: "Usługi stolarskie i CNC Warszawa – meble, reliefy, stoły",
    description:
        "Usługi stolarskie i CNC w Warszawie: reliefy na zamówienie, panele dekoracyjne, stoły z żywicą epoksydową oraz meble z montażem u klienta.",
    path: "/projects/carpentry",
    image: "/epoxyResin.jpg",
    keywords: [
        "usługi CNC Warszawa",
        "usługi stolarskie Warszawa",
        "stoły z żywicą epoksydową",
        "reliefy drewniane",
    ],
});

export default function CarpentryPage() {
    return (
        <ProjectGallery
            title="Usługi stolarskie i CNC"
            description="Precyzyjna obróbka drewna oraz realizacje stolarskie."

            items={[
                {
                    title: "Wykonywanie reliefów według projektu klienta",
                    description:
                        `Jesteśmy w stanie wykonać z precyzją do 0,001mm skomplikowane kształty, napisy, reklamy itp.

                        ✔ Szeroki wybór materiałów 
                        ✔ Wysoka jakość wykonania 
                        ✔ Szybka realizacja`,
                    image: "/reliefs.jpg"
                },

                {
                    title: "Ozdobne panale naścienne",
                    description:
                        `Nadaj swojemu wnętrzu niepowtażalnego charakteru.
                        
                        ✔ duży wybór wzorów
                        ✔ Niepowtarzalne oryginalne wykonanie`,
                    image: "/womanRelief.jpg"
                },

                {
                    title: "Stoły z żywicą epoksydowa i nie tylko",
                    description:
                        `Mamy szerokie doświadczenie w realizacji dużych stołow z żywicą epoksydową.

                        ✔ wykonanie według projektu klienta
                        ✔ podejmujemy się wykonywania stołów z monolitów jak i klejonki drewnianej`,
                    image: "/epoxyResin.jpg"
                },

                {
                    title: "Meble z montazem u klienta",
                    description:
                        `Drewno to nasza pasja pod każdym wględem.

                        Gdy pogoda nie pozwala na pracę wycinkach, można czas poświęcić na obróbkę drewna.
                        Oferujemy wykonanie mebli z montażem u klienta jeśli zamówienie jest na wymiar`,
                    image: "/shelfs.jpg"
                }
            ]}

        />
    );
}
