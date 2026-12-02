import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Meninges Labs — Multilingual AI Voice Receptionists",
    short_name: "Meninges Labs",
    description:
      "Multilingual AI voice receptionists and voice agents that help Indian businesses answer calls, manage enquiries and serve customers.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFF4E6",
    theme_color: "#FF7300",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-1024.png", sizes: "1024x1024", type: "image/png", purpose: "any" },
    ],
  };
}
