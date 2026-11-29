import type { Metadata } from "next";
import SiteApp from "./components/site-app";

export const metadata: Metadata = {
  title: "Kociamberki – Mrucząca Przystań",
  description: "Poznaj podopiecznych Stowarzyszenia Kociamberki – Mrucząca Przystań w Poznaniu. Adoptuj, zostań domem tymczasowym lub pomóż kotom.",
  openGraph: {
    title: "Kociamberki – Mrucząca Przystań",
    description: "Pomagamy kotom bezdomnym, zmieniając ich życia na lepsze. Bo bezdomne nie znaczy niekochane.",
    locale: "pl_PL",
    type: "website"
  }
};

export default function HomePage() {
  return <SiteApp/>;
}
