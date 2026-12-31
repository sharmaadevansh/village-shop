import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "दादा लाई | Dada Laai",
    short_name: "दादा लाई",
    description: "दादा लाई के स्पेशल पलंग, खाट, खटोले, पीढ़े और लड्डू गोपाल जी के झूले-खटोले।",
    start_url: "/",
    display: "standalone",
    background_color: "#faf3e4",
    theme_color: "#2f4832",
    icons: [
      {
        src: "/logo.png",
        sizes: "471x471",
        type: "image/png"
      }
    ]
  };
}
