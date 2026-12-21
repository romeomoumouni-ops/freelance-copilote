import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Freelance Copilot · Un cap pour votre activité freelance",
  description:
    "Une première version d'un parcours freelance assisté par l'IA, de la prospection aux projets web. Livré en archive ZIP contenant un skill GPT, pour 50 000 FCFA en paiement unique.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
