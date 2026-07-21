import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "IvoGo",
    short_name: "IvoGo",
    description: "Covoiturage simple pour la Côte d'Ivoire",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFDF8",
    theme_color: "#005F31",
    icons: [
      {
        src: "/logo/Ivogo-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
