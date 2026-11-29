import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Kociamberki – Mrucząca Przystań", template: "%s | Kociamberki" },
  description: "Poznaj podopiecznych Stowarzyszenia Kociamberki – Mrucząca Przystań w Poznaniu. Adoptuj, zostań domem tymczasowym lub pomóż kotom.",
  openGraph: { title: "Kociamberki – Mrucząca Przystań", description: "Pomagamy kotom bezdomnym, zmieniając ich życia na lepsze.", locale: "pl_PL", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet"/><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"/></head><body>{children}</body></html>;
}
