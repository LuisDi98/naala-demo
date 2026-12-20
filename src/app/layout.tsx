import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  title: "Lumen Residencial · demo del configurador",
  description: "Demo con datos ficticios de un configurador de vivienda hecho por ForKode.",
  robots: { index: false },
};

export const viewport: Viewport = {
  themeColor: "#0b0e13",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${instrument.variable}`}>
      <body className="min-h-screen">
        <div className="no-print border-b border-line px-4 py-2 text-center text-xs text-silver">
          Demo con marca y datos ficticios. Configurador real hecho por{" "}
          <a href="https://github.com/Forkode-team" className="font-semibold text-gold underline underline-offset-4 hover:text-gold-light">
            ForKode
          </a>
          .
        </div>
        {children}
      </body>
    </html>
  );
}
