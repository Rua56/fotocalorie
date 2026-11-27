import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FotoCalorie",
    short_name: "FotoCalorie",
    description: "Conta le calorie con una foto, in italiano",
    start_url: "/diario",
    display: "standalone",
    background_color: "#fbf7ef",
    theme_color: "#fbf7ef",
    lang: "it",
    icons: [
      { src: "/icona-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icona-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icona-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
