
import ProjectGallery from "@/components/sections/ProjectGallery";

export default function FirewoodPage() {
  return (
    <ProjectGallery
      title="Drewno kominkowe"
      description="Oferujemy wysokiej jakości drewno kominkowe – suche, przygotowane i gotowe do użycia."
      video="/firewood.mp4"
      images={[
        "/firewood1.jpg",
        "/firewood2.jpg",
        "/firewood3.jpg",
        "/firewood4.jpg"
      ]}
    />
  );
}
