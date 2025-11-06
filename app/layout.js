import "@/node_modules/react-modal-video/css/modal-video.css";
import "../public/assets/css/style.css";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/free-mode";

import "../app/main.css"; // 🎨 Tu nueva línea gráfica
import { dM_Sans } from "@/lib/font";

export const metadata = {
  title: "Construvid EC — Estructuras en Vidrio",
  description:
    "Transformamos sueños en realidad con soluciones en vidrio, aluminio y acabados arquitectónicos de alta calidad en todo Ecuador.",
  icons: {
    icon: "/favicon.png", // 🧩 Tu favicon actual siempre activo
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${dM_Sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
