import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "चौपाल खाट घर | Chaupal Khat Ghar",
    short_name: "चौपाल खाट",
    description: "स्पेशल पलंग, खाट, खटोले, पीढ़े और सजावटी झूले का द्विभाषी पोर्टफोलियो शोकेस डेमो।",
    start_url: "/",
    display: "standalone",
    background_color: "#faf3e4",
    theme_color: "#2f4832",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  };
}
