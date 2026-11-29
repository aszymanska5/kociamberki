import type { Metadata } from "next";
import Link from "next/link";
import CMS from "../../../data/cms-data.mjs";
import CatGallery from "../../components/cat-gallery";
import { Footer, Header } from "../../components/site-app";

export function generateStaticParams() {
  return CMS.cats.map((cat: { id: string }) => ({ slug: cat.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = CMS.cats.find((item: { id: string }) => item.id === slug);
  return { title: cat ? `${cat.name} — podopieczny Kociamberków` : "Nie znaleźliśmy kota", description: cat ? `Poznaj profil kota ${cat.name} ze Stowarzyszenia Kociamberki – Mrucząca Przystań.` : "Profil kota ze Stowarzyszenia Kociamberki." };
}

export default async function CatPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = CMS.cats.find((item: { id: string }) => item.id === slug);
  if (!cat) return <main className="container cat-missing"><h1>Nie znaleźliśmy takiego kociamberka.</h1><Link className="button" href="/#adopcja">Wróć do podopiecznych</Link></main>;
  const available = ["urgent", "adoption", "foster"].includes(cat.status);
  const photos: string[] = cat.photos?.length ? cat.photos : [cat.photo];
  const back = cat.status === "adopted" ? "/#adoptowane" : cat.status === "rainbow" ? "/#teczowy-most" : "/#adopcja";
  return <><Header/><main id="app" className="cat-route"><section className="page-hero cat-profile-hero"><div className="container"><Link className="text-link" href={back}>← Wróć do podopiecznych</Link></div></section><section className="section compact"><div className="container"><article className="cat-profile-page"><div className="cat-profile-grid"><CatGallery name={cat.name} photos={photos}/><div className="cat-profile-info">{available && <span className={`status-badge ${cat.status === "urgent" ? "urgent" : cat.status === "foster" ? "foster" : ""}`}>{cat.status === "urgent" ? "Pilnie do adopcji" : cat.status === "foster" ? "Szukam domu tymczasowego" : "Do adopcji"}</span>}<h1>{cat.name}</h1><p className="cat-profile-kicker"><strong>Info</strong><span>Lorem ipsum</span></p><div className="cat-profile-facts">{[["Płeć", cat.sexLabel], ["Wiek", cat.ageLabel], ["FIV / FeLV", cat.fivfelv], ["Towarzystwo", cat.company]].map(([label, value]) => <div className="meta-item" key={label}><span className="meta-label">{label}</span><span className="meta-value">{value || "Lorem ipsum"}</span></div>)}</div></div></div>{cat.description ? <section className="cat-profile-description"><h2>Opis</h2><p>{cat.description}</p></section> : <div className="sleepy-note cat-profile-sleepy"><img className="profile-placeholder-image" src="/assets/description-placeholder.jpg" alt="Grafika zastępcza: opis kota w trakcie przygotowania."/><strong>😴 OPIS W TRAKCIE DRZEMKI, NIEDŁUGO SIĘ POJAWI!</strong><span>(Opis czeka na akceptację Naczelnego Mruczka – dopytaj o mnie u dziewczyn!)</span></div>}{available && <div className="cat-profile-cta"><a className="button" href={CMS.siteSettings.socialLinks[0].url} target="_blank" rel="noreferrer">{cat.status === "foster" ? "Chcę zostać domem tymczasowym" : "Chcę adoptować"}</a></div>}{cat.wishes && available && <section className="cat-profile-needs"><h2>Lista potrzeb</h2><ul className="check-list">{cat.wishes.map((wish: string, i: number) => <li key={i}><i className="fa-solid fa-star"/>{wish}</li>)}</ul><a className="button ghost small" href={CMS.siteSettings.socialLinks[0].url} target="_blank" rel="noreferrer">Zostań patronem</a></section>}</article></div></section></main><div className="container cat-route-footer"><Link href="/">Strona główna</Link></div><Footer/></>;
}
