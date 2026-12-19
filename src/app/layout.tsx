import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Lumen Residencial · demo del configurador",
  description: "Demo con datos ficticios de un configurador de vivienda hecho por ForKode.",
  robots: { index: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <div className="no-print bg-forest px-4 py-2 text-center text-sm text-white">
          Demo con marca y datos ficticios. Configurador real hecho por{" "}
          <a href="https://github.com/Forkode-team" className="font-semibold underline">
            ForKode
          </a>
          .
        </div>
        {children}
      </body>
    </html>
  );
}
