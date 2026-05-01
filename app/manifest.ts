import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Парикмахерская У Дома",
    short_name: "У Дома",
    description: "Локальная парикмахерская: стрижки, укладки, окрашивание и удобная онлайн-запись.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f7fb",
    theme_color: "#b91c1c",
    lang: "ru",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
