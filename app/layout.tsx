import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Space_Grotesk } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import GalleryProvider from "@/components/Gallery";
import GrainOverlay from "@/components/ui/GrainOverlay";
import Navbar from "@/components/Navbar";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Victor Rumbo — Artista 2D y 3D",
  description:
    "Del plano al recorrido. Portafolio de Victor Rumbo: activaciones de marca en 3D, recorridos virtuales, video renders y diseño 2D.",
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll>
          <GalleryProvider>
            <Navbar />
            {children}
          </GalleryProvider>
          <GrainOverlay />
        </SmoothScroll>
      </body>
    </html>
  );
}
