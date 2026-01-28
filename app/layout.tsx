import type { Metadata } from "next";
import { Playfair_Display, Great_Vibes, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair" 
});

const greatVibes = Great_Vibes({ 
  weight: "400", 
  subsets: ["latin"], 
  variable: "--font-great-vibes" 
});

const montserrat = Montserrat({ 
  subsets: ["latin"], 
  variable: "--font-montserrat" 
});

export const metadata: Metadata = {
  title: "Luz & Fabián 💍", // Título actualizado
  description: "Invitación a nuestra boda civil",
  icons: {
    // Configuración para usar tus rosas como favicon
    icon: "/rosas.png",
    apple: "/rosas.png",
    shortcut: "/rosas.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${playfair.variable} ${greatVibes.variable} ${montserrat.variable} antialiased bg-[#FAF9F6] text-[#2c2c2c]`}>
        {children}
      </body>
    </html>
  );
}