import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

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
    <html lang="es" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen">
        <div className="no-print border-b border-line bg-white/[0.03] px-4 py-2 text-center text-xs tracking-wide text-silver">
          Demo con marca y datos ficticios. Configurador real hecho por{" "}
          <a
            href="https://github.com/Forkode-team"
            className="font-semibold text-gold underline decoration-gold/40 underline-offset-4 hover:text-gold-light"
          >
            ForKode
          </a>
          .
        </div>
        {children}
      </body>
    </html>
  );
}
