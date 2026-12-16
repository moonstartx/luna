// EXEMPLE LUNA · site de Claire (rangement à domicile, Angers), validé par Thomas le 16/12/2026.
// À reprendre : le niveau de finition (voir LISEZ-MOI.md). À ne jamais reprendre : les textes, les couleurs, cette mise en page telle quelle.
import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Claire · rangement à domicile à Angers",
  description:
    "J'aide les mamans qui travaillent à retrouver une maison qui respire, sans y passer leurs week-ends. Angers et 20 km autour.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${hanken.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
