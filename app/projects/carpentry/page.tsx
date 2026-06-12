import ProjectGallery from "@/components/sections/ProjectGallery";


export default function CarpentryPage() {
  return (
    <ProjectGallery
      title="Usługi stolarskie i CNC"
      description="Precyzyjna obróbka drewna oraz realizacje stolarskie."
      video="/cnc.mp4"
      images={[
        "/cnc1.jpg",
        "/cnc2.jpg",
        "/cnc3.jpg"
      ]}
    />
  );
}
