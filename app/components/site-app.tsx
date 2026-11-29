"use client";

import Link from "next/link";
import { createContext, type CSSProperties, useContext, useEffect, useMemo, useState } from "react";
import CMS_SOURCE from "../../data/cms-data.mjs";
import { normalizePolishTypography } from "../../lib/typography";
import { sitePath } from "../../lib/site-paths";

const CMS_FALLBACK = normalizePolishTypography(CMS_SOURCE);
const CMSContext = createContext<any>(CMS_FALLBACK);
const useCMS = () => useContext(CMSContext);
const external = (href: string, label: string, className = "button") => <a className={className} href={href} target="_blank" rel="noreferrer">{label}</a>;

function SocialLinks({ includeEmail = false }: { includeEmail?: boolean } = {}) {
  const settings = useCMS().siteSettings;
  const social = settings.socialLinks;
  return <div className="social-row">{social.map((item: any) => <a className={`social-chip social-${item.label.toLowerCase()}`} key={item.label} href={item.url} target="_blank" rel="noreferrer"><i className={`fa-brands ${item.label === "Instagram" ? "fa-instagram" : "fa-facebook-f"}`} aria-hidden="true"/><span>{item.label}</span></a>)}{includeEmail && <a className="social-chip social-mail" href={`mailto:${settings.email || "kociambrypoznan1@gmail.com"}`}><i className="fa-solid fa-envelope" aria-hidden="true"/><span>Napisz e-mail</span></a>}</div>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState("");
  const [mobileOpen, setMobileOpen] = useState("");
  const groups = [
    { title: "Nasi podopieczni", links: [["Do adopcji", "adopcja"], ["Adoptowane", "adoptowane"], ["Za Tęczowym Mostem", "teczowy-most"], ["Patronat", "patronat"]] },
    { title: "Daj dom", links: [["Dom stały", "dom-staly"], ["Dom tymczasowy", "dom-tymczasowy"]] },
    { title: "Jak pomóc?", links: [["Pomoc rzeczowa", "pomoc-rzeczowa"], ["Ocalone Łapki", "ocalone-lapki"], ["Bazarek", "bazarek"], ["Wsparcie finansowe", "wsparcie-finansowe"], ["1,5% podatku", "podatek"]] }
  ];
  useEffect(() => {
    const close = (event: MouseEvent) => { if (!(event.target as HTMLElement).closest(".desktop-nav")) setDesktopOpen(""); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  const links = (mobile = false) => <>
    {groups.map(group => <details className={mobile ? "mobile-nav-group" : "nav-group"} key={group.title} open={mobile ? mobileOpen === group.title : desktopOpen === group.title}>
      <summary onClick={(event) => { event.preventDefault(); if (mobile) setMobileOpen(mobileOpen === group.title ? "" : group.title); else setDesktopOpen(desktopOpen === group.title ? "" : group.title); }}>{group.title}<i className="fa-solid fa-chevron-down" aria-hidden="true"/></summary>
      <div className={mobile ? "mobile-submenu" : "nav-menu"}>{group.links.map(([label, route]) => <a key={route} href={sitePath(`/#${route}`)} onClick={() => { setOpen(false); setMobileOpen(""); setDesktopOpen(""); }}>{label}</a>)}</div>
    </details>)}
    <a className={mobile ? "mobile-menu-link" : "nav-link"} href={sitePath("/#wolontariat")} onClick={() => { setOpen(false); setMobileOpen(""); }}>Wolontariat</a>
    <a className={mobile ? "mobile-menu-link" : "nav-link"} href={sitePath("/#kontakt")} onClick={() => { setOpen(false); setMobileOpen(""); }}>Kontakt</a>
  </>;
  return <header className="site-header"><div className="container header-inner">
    <a className="brand" href={sitePath("/")} aria-label="Kociamberki — strona główna"><img className="brand-logo" src={sitePath("/assets/logo-kociamberki.png")} alt="Logo Kociamberków: kot w dłoniach"/><span><span className="brand-name">Kociamberki</span><span className="brand-sub">MRUCZĄCA PRZYSTAŃ · POZNAŃ</span></span></a>
    <nav className="desktop-nav" aria-label="Główna nawigacja">{links()}</nav>
    <div className="header-actions"><button className="menu-toggle" aria-label={open ? "Zamknij menu" : "Otwórz menu"} aria-expanded={open} onClick={() => setOpen(!open)}><i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`}/></button></div>
  </div>{open && <nav className="container mobile-menu open" aria-label="Menu mobilne">{links(true)}</nav>}</header>;
}

export function Footer() {
  const CMS = useCMS();
  const s = CMS.siteSettings;
  return <footer className="site-footer"><div className="container"><div className="footer-grid"><div><div className="footer-brand"><img className="brand-logo footer-logo" src={sitePath("/assets/logo-kociamberki.png")} alt="Logo Kociamberków"/><span><span className="brand-name">{s.shortName}</span><span className="brand-sub">MRUCZĄCA PRZYSTAŃ · POZNAŃ</span></span></div><SocialLinks/></div><div><h3 className="footer-heading">Dane stowarzyszenia</h3><div className="footer-links"><span>NIP: {s.nip}</span><span>REGON: {s.regon}</span></div></div><div><h3 className="footer-heading">Kocie sprawy</h3><div className="footer-links"><a href={sitePath("/#adopcja")}>Poznaj koty</a><a href={sitePath("/#dom-tymczasowy")}>Zostań domem tymczasowym</a><a href={sitePath("/#pomoc-rzeczowa")}>Lista potrzeb</a><a href={sitePath("/#wolontariat")}>Dołącz do wolontariatu</a><a href={sitePath("/#polityka-prywatnosci")}>Polityka prywatności</a></div></div></div><p className="footer-tagline">{s.footerTagline || "Pomagamy kotom bezdomnym, zmieniając ich życia na lepsze. Bo bezdomne nie znaczy niekochane."}</p><div className="footer-bottom"><span>© {new Date().getFullYear()} {s.name}</span></div></div></footer>;
}

function CatCard({ cat }: { cat: any }) {
  const categories = cat.categories || [cat.status];
  const status = ["urgent", "foster", "adoption"].find((category) => categories.includes(category)) || "adoption";
  const label = status === "urgent" ? "Pilnie do adopcji" : status === "foster" ? "Szukam domu tymczasowego" : "Do adopcji";
  return <article className={`cat-card ${status}`}><div className="cat-card-top"><span className={`status-badge ${status}`}>{label}</span></div><Link href={`/kot/${cat.id}`} aria-label={`Poznaj kota ${cat.name}`}><img className="cat-photo" src={sitePath(cat.photo)} alt={`Portret kota o imieniu ${cat.name}`} loading="lazy"/></Link><h3>{cat.name}</h3><div className="cat-meta"><div className="meta-item"><span className="meta-label">Płeć</span><span className="meta-value">{cat.sexLabel}</span></div><div className="meta-item"><span className="meta-label">Wiek</span><span className="meta-value">{cat.ageLabel}</span></div><div className="meta-item"><span className="meta-label">FIV / FeLV</span><span className="meta-value">{cat.fivfelv}</span></div><div className="meta-item"><span className="meta-label">Towarzystwo</span><span className="meta-value">{cat.company}</span></div></div><div className="cat-card-actions"><Link className="button ghost small" href={`/kot/${cat.id}`}>Poznaj bliżej</Link></div></article>;
}

function pageImage(page: any, key: string, fallback: string) {
  return sitePath(page.images?.find((image: any) => image.key === key)?.url || fallback);
}

function PageHero({ eyebrow, title, intro }: { eyebrow?: string; title?: string; intro?: string }) {
  return <section className="page-hero"><div className="container">{eyebrow && <div className="section-label">{eyebrow}</div>}{title && <h1>{title}</h1>}{intro && <p>{intro}</p>}</div></section>;
}

function ContentCards({ title, items, icon = "fa-circle-check" }: { title: string; items: string[]; icon?: string }) {
  return <div className="content-card"><h3>{title}</h3><ul className="check-list">{items.map((item, i) => <li key={i}><i className={`fa-solid ${icon}`} aria-hidden="true"/><span>{item}</span></li>)}</ul></div>;
}

function Home() {
  const CMS = useCMS();
  const c = CMS.pagesContent.home;
  const urgent = CMS.cats.filter((cat: any) => (cat.categories || [cat.status]).includes("urgent"));
  const heroImage = pageImage(c, "hero", "/assets/home-hero.jpg");
  return <><section className="hero" style={{ "--hero-image": `url("${heroImage}")` } as CSSProperties}><div className="container hero-grid"><div><span className="eyebrow">{c.eyebrow}</span>{c.title && <h1>{c.title}</h1>}<p className="hero-copy">{c.intro}</p><div className="hero-actions"><a href="#adopcja" className="button">Poznaj koty</a></div></div><div className="hero-photo-wrap"><img className="hero-photo" src={heroImage} alt={c.images?.find((image: any) => image.key === "hero")?.alt || "Kot w kocu, spoglądający w obiektyw"} /></div></div></section><section className="section compact"><div className="container"><div className="section-head"><div><div className="section-label">{c.urgentIntro}</div></div><a href="#adopcja" className="text-link">Zobacz wszystkie koty →</a></div><div className="cards-grid">{urgent.map((cat: any) => <CatCard key={cat.id} cat={cat}/>)}</div></div></section><section className="section soft-section"><div className="container"><div className="split-card"><img className="split-photo" src={pageImage(c, "support", "/assets/home-support.jpeg")} alt={c.images?.find((image: any) => image.key === "support")?.alt || "Kot wyciąga łapkę w stronę człowieka"} loading="lazy"/><div className="split-content">{c.supportEyebrow && <div className="section-label">{c.supportEyebrow}</div>}<h2>{c.supportTitle}</h2>{c.supportIntro && <p>{c.supportIntro}</p>}<ul className="feature-list">{c.supportWays.map((way: string) => <li key={way}><i className="fa-solid fa-circle-check"/>{way}</li>)}</ul><a className="button amber" href="#pomoc-rzeczowa">{c.supportAction} →</a></div></div></div></section></>;
}

function Adoption() {
  const CMS = useCMS();
  const [status, setStatus] = useState("all");
  const [sex, setSex] = useState("all");
  const [age, setAge] = useState("all");
  const cats = useMemo(() => CMS.cats.filter((cat: any) => { const categories = cat.categories || [cat.status]; return ["urgent", "adoption", "foster"].some((category) => categories.includes(category)) && (status === "all" || categories.includes(status)) && (sex === "all" || cat.sex === sex) && (age === "all" || Number.isFinite(cat.ageMonths) && (age === "under1" && cat.ageMonths < 12 || age === "1to3" && cat.ageMonths >= 12 && cat.ageMonths < 48 || age === "4to8" && cat.ageMonths >= 48 && cat.ageMonths < 108 || age === "over8" && cat.ageMonths >= 108)); }), [CMS.cats, status, sex, age]);
  const grouped = status === "all" ? [{ key: "urgent", title: "🚨 Do pilnej adopcji" }, { key: "adoption", title: "🐾 Do adopcji" }, { key: "foster", title: "🏡 Szukające domu tymczasowego (DT)" }] : [{ key: status, title: "" }];
  return <><PageHero {...CMS.pagesContent.cats}/><section className="section compact"><div className="container"><div className="filter-panel"><label className="filter-control">Status<select value={status} onChange={e => setStatus(e.target.value)}><option value="all">Wszystkie</option><option value="urgent">Do pilnej adopcji</option><option value="adoption">Do adopcji</option><option value="foster">Szukające DT</option></select></label><label className="filter-control">Płeć<select value={sex} onChange={e => setSex(e.target.value)}><option value="all">Wszystkie</option><option value="Kocur">Kocur ♂️</option><option value="Kotka">Kotka ♀️</option></select></label><label className="filter-control">Wiek<select value={age} onChange={e => setAge(e.target.value)}><option value="all">Wszystkie</option><option value="under1">Mniej niż rok</option><option value="1to3">1–3</option><option value="4to8">4–8</option><option value="over8">Powyżej 8</option></select></label><button type="button" className="button ghost small filter-reset" onClick={() => { setStatus("all"); setSex("all"); setAge("all"); }} disabled={status === "all" && sex === "all" && age === "all"}>Wyczyść filtry</button></div>{cats.length ? grouped.map(group => { const entries = cats.filter((cat: any) => { const categories = cat.categories || [cat.status]; return categories.includes(group.key) && (status !== "all" || group.key === "urgent" || group.key === "adoption" && !categories.includes("urgent") || group.key === "foster" && !categories.includes("urgent") && !categories.includes("adoption")); }); return entries.length ? <section className="cat-group" key={group.key}>{group.title && <h2 className="group-heading">{group.title}</h2>}<div className="cards-grid">{entries.map((cat: any) => <CatCard key={cat.id} cat={cat}/>)}</div></section> : null; }) : <div className="empty-state">Nie znaleźliśmy kota dla tych filtrów. Uzupełnimy dane profili i zapraszamy do ponownego sprawdzenia.</div>}</div></section></>;
}

function NeedCards() {
  const CMS = useCMS();
  const c = CMS.pagesContent.physical;
  const [message, setMessage] = useState("");
  const copy = async (value: string) => { try { await navigator.clipboard.writeText(value); setMessage("Skopiowano dane paczkomatu."); } catch { setMessage("Nie udało się skopiować. Zaznacz i skopiuj dane ręcznie."); } window.setTimeout(() => setMessage(""), 3000); };
  return <><section className="section compact"><div className="container"><div className="needs-heading"><h2>Co przyda się w kociarni?</h2><p>{c.introText}</p></div><div className="need-grid">{c.needs.map((need: any) => <article className="need-card" key={need.name}><div className="need-visual"><img src={sitePath(need.image)} alt={need.alt} loading="lazy"/></div><div className="need-card-content"><h3>{need.name}</h3>{need.note && <p>{need.note}</p>}<ul className="need-examples">{need.examples.map((item: string) => <li key={item}><i className="fa-solid fa-star"/>{item}</li>)}</ul></div></article>)}</div><div className="drop-box"><h2>Gdzie wysłać paczkę?</h2>{CMS.siteSettings.dropPoints.map((drop: any) => <div className="drop-row" key={drop.name}><div><strong>{drop.name}</strong><span>{drop.address}</span></div><button className="button ghost small" onClick={() => copy(`${drop.name}: ${drop.address}`)}>Kopiuj dane</button></div>)}<p className="courier-note">{c.courierNote}</p>{message && <p role="status">{message}</p>}</div></div></section></>;
}

function CatsInNeed() {
  const CMS = useCMS();
  const [selected, setSelected] = useState<any>(null);
  const cats = CMS.cats.filter((cat: any) => (cat.categories || [cat.status]).includes("patronage"));
  return <><PageHero eyebrow="Patronat" intro={CMS.pagesContent.patronat.intro}/><section className="section compact patron-section"><div className="container cards-grid">{cats.map((cat: any) => <article className="cat-card patron-cat" key={cat.id}><img className="cat-photo" src={sitePath(cat.photo)} alt={`Portret kota ${cat.name}`} loading="lazy"/><h3>{cat.name}</h3><div className="drop-box"><h4>Lista potrzeb</h4><ul className="check-list">{(cat.wishes || []).map((wish: string, i: number) => <li key={i}><i className="fa-solid fa-star"/>{wish}</li>)}</ul></div><button className="button" onClick={() => setSelected(cat)}>Lista potrzeb</button></article>)}</div></section>{selected && <div className="modal-backdrop" role="presentation"><section className="content-card patron-modal" role="dialog" aria-modal="true" aria-labelledby="patron-title" onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Zamknij">×</button><span className="patron-icon" aria-hidden="true">🎁</span><h2 id="patron-title">Zostań patronem</h2><p>Wybierasz potrzeby dla: <strong>{selected.name}</strong></p><p>Wybierz coś z listy potrzeb…</p><ul className="check-list patron-wishes">{(selected.wishes || []).map((wish: string, i: number) => <li key={i}><i className="fa-solid fa-star"/>{wish}</li>)}</ul><div className="patron-address"><strong>AllegroBox</strong><span>Madziarska 2, 61-619 Poznań</span></div><div className="patron-address"><strong>Paczkomat InPost</strong><span>Sarmacka 7, 61-616 Poznań</span></div><p>Jeśli chcesz przekazać dar osobiście lub kurierem na adres - napisz do nas na Facebooku lub Instagramie.</p><SocialLinks/></section></div>}</>;
}

function Memory({ status }: { status: "adopted" | "rainbow" }) {
  const CMS = useCMS();
  const cats = CMS.cats.filter((cat: any) => (cat.categories || [cat.status]).includes(status));
  const c = CMS.pagesContent[status];
  return <><PageHero eyebrow={c.eyebrow} intro={c.intro}/><section className="section compact"><div className="container"><div className="rainbow-grid">{cats.map((cat: any) => <article className="memory-cat" key={cat.id}><img src={sitePath(cat.photo)} alt={`Portret kota o imieniu ${cat.name}`} loading="lazy"/><h3>{cat.name}</h3></article>)}</div></div></section></>;
}

function Bazaar() {
  const CMS = useCMS();
  const c = CMS.pagesContent.bazaar;
  const state = c.statusDetails[c.status] || c.statusDetails["to-complete"];
  return <><PageHero {...c}/><section className="section compact"><div className="container"><div className="bazaar-status" data-status={c.status}><span className="bazaar-status-icon" aria-hidden="true">{c.status === "live" ? "🔔" : c.status === "collecting" ? "📦" : "🐾"}</span><div><h2>{state.title}</h2><p>{state.text}</p><div className="bazaar-link">{external(CMS.siteSettings.links.bazaar, "Obserwuj naszą grupę na Facebooku", "button small")}</div></div></div></div></section></>;
}

function Fundraisers() {
  const CMS = useCMS();
  const c = CMS.pagesContent.finance;
  const [copied, setCopied] = useState(false);
  return <><PageHero {...c}/><section className="section compact"><div className="container"><div className="fundraiser-grid">{c.fundraisers.map((campaign: any, index: number) => <article className="fundraiser-widget-card" key={`${campaign.title}-${index}`}><div className="fundraiser-widget-top"><span className="fundraiser-category">{campaign.category}</span><span className="widget-source">Aktualne dane</span></div><iframe className="fundraiser-widget" src={campaign.widgetUrl} width="430" height="500" scrolling="no" title={`${campaign.title} — widżet zbiórki Pomagam.pl`} loading="lazy"/><div className="fundraiser-widget-foot"><span>Widżet Pomagam.pl</span>{external(CMS.siteSettings.links[campaign.linkKey], "Otwórz zbiórkę ↗", "text-link")}</div></article>)}</div><p className="fundraiser-note">{c.manualUpdateNote}</p><div className="content-card transfer-card"><h2>Przelew bezpośredni</h2><p>Oprócz zbiórek zewnętrznych można nas wesprzeć również bezpośrednio przelewem.</p><div className="drop-row"><div><strong>Numer konta</strong><span>{c.bankTransfer.account}</span></div><button className="button ghost small" onClick={async () => { try { await navigator.clipboard.writeText(c.bankTransfer.account); setCopied(true); window.setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); } }}>Kopiuj numer</button></div><p className="transfer-title">Tytuł przelewu: {c.bankTransfer.title}</p>{copied && <p role="status">Skopiowano numer konta.</p>}</div></div></section></>;
}

function Tax() {
  const CMS = useCMS();
  const c = CMS.pagesContent.tax;
  const [copied, setCopied] = useState("");
  const copy = async (key: string, value: string) => { try { await navigator.clipboard.writeText(value); setCopied(key); window.setTimeout(() => setCopied(""), 2200); } catch { setCopied("error"); } };
  return <><section className="section compact"><div className="container tax-cards"><article className="content-card"><h2>{c.firstTitle}</h2><p>{c.firstText}</p></article><article className="content-card"><h2>{c.whyTitle}</h2><p>{c.whyText}</p><img className="tax-example" src={sitePath("/assets/tax-example.png")} alt="Przykład rubryk deklaracji PIT z numerem KRS i celem szczegółowym Kociamberków"/><div className="drop-row"><div><strong>KRS</strong><span>{c.krs}</span></div><button className="button ghost small" onClick={() => copy("krs", c.krs)}>Kopiuj</button></div><div className="drop-row"><div><strong>Cel szczegółowy</strong><span>{c.goal} {c.goalCode}</span></div><button className="button ghost small" onClick={() => copy("goal", `${c.goal} ${c.goalCode}`)}>Kopiuj</button></div>{external(CMS.siteSettings.links.taxInfo, "Strona Fundacji Młodzi-Młodym ↗", "text-link")}{copied && <p role="status">{copied === "error" ? "Nie udało się skopiować." : "Skopiowano."}</p>}</article><article className="content-card"><h2>{c.spendingTitle}</h2><p>{c.spendingText}</p></article></div></section></>;
}

function TextPage({ route }: { route: string }) {
  const CMS = useCMS();
  const social = CMS.siteSettings.socialLinks;
  const c = CMS.pagesContent[route === "dom-staly" ? "adoption" : route === "dom-tymczasowy" ? "foster" : route === "wolontariat" ? "volunteer" : "contact"];
  if (route === "dom-staly") return <><PageHero {...c}/><section className="section compact"><div className="container"><div className="content-card adoption-process"><h2>Jak wygląda adopcja?</h2>{c.steps.map((step: string) => <p key={step}>{step}</p>)}</div><div className="content-columns"><ContentCards title="Warunki adopcji" items={c.requirements}/><div className="content-card"><h3>Jesteśmy z Tobą na każdym etapie</h3><p>Na każdym etapie tego procesu jesteśmy dostępne, by zapewnić wsparcie, również po adopcji kota. Zależy nam na tym, aby ta ogromna zmiana przeszła możliwie najbardziej gładko dla nas wszystkich.</p><p>Napisz do nas na <a href={social[0].url} target="_blank" rel="noreferrer">Instagramie</a>, <a href={social[1].url} target="_blank" rel="noreferrer">Facebooku</a> lub maila na adres <a href="mailto:kociambrypoznan1@gmail.com">kociambrypoznan1@gmail.com</a></p></div></div></div></section></>;
  if (route === "dom-tymczasowy") return <><PageHero {...c}/><section className="section compact"><div className="container"><div className="content-card"><h2>Szukamy domów tymczasowych dla:</h2><ul className="check-list">{c.lookingFor.map((item: string) => <li key={item}><i className="fa-solid fa-circle-check"/>{item}</li>)}</ul><p>{c.procedure}</p></div><div className="content-columns"><ContentCards title="Co zapewnia stowarzyszenie?" items={c.provides}/><div className="content-card"><h3>Ważne!</h3><p>{c.important}</p></div></div></div></section></>;
  if (route === "wolontariat") return <><PageHero {...c}/><section className="section compact"><div className="container"><div className="volunteer-list">{c.roles.map((role: any) => <article className="volunteer-card" key={role.title}><h3>{role.title}</h3><p>{role.text}</p></article>)}</div>{c.images?.find((image: any) => image.key === "volunteer") && <img className="volunteer-photo" src={pageImage(c, "volunteer", "")} alt={c.images.find((image: any) => image.key === "volunteer")?.alt || "Wolontariat Kociamberków"} loading="lazy"/>}<p className="volunteer-extra">Może masz inne pomysły, jak nas wspomóc? Napisz do nas i chętnie to obgadamy. Każde wsparcie ma znaczenie.</p><div className="quiz-banner volunteer-join"><h2>Dołącz do kociej ekipy</h2><a className="button" href={sitePath("/#kontakt")}>Napisz do nas</a></div></div></section></>;
  return <section id="kontakt" className="section compact"><div className="container contact-grid"><div className="content-card"><h3>Napisz do nas</h3><p>Najłatwiej skontaktujesz się z nami przez wiadomość na Instagramie lub Facebooku. Odpowiemy, kiedy skończymy miziać kotki.</p><SocialLinks includeEmail/></div><div className="content-card"><h3>Dane stowarzyszenia</h3><p>NIP: {CMS.siteSettings.nip}</p><p>REGON: {CMS.siteSettings.regon}</p></div></div></section>;
}

function SimpleSupport({ route }: { route: string }) {
  const CMS = useCMS();
  const c = route === "ocalone-lapki" ? CMS.pagesContent.paws : route === "wsparcie-finansowe" ? CMS.pagesContent.finance : CMS.pagesContent.tax;
  if (route === "wsparcie-finansowe") return <Fundraisers/>;
  if (route === "podatek") return <Tax/>;
  if (route === "bazarek") return <Bazaar/>;
  return <><PageHero {...c}/><section className="section compact"><div className="container"><div className="content-card paws-process"><h2>{c.processTitle}</h2><ol className="step-list">{c.process.map((step: string) => <li key={step}>{step}</li>)}</ol></div><div className="package-grid paws-package-grid">{c.packages.map((item: any) => <article className="package-card" key={item.name}><h3>{item.name}</h3><strong className="package-price">{item.price}</strong></article>)}</div><div className="paws-link">{external(CMS.siteSettings.links.rescuedPaws, "Zobacz pakiety i produkty na Ocalonych Łapkach ↗")}</div></div></section></>;
}

export default function SiteApp({ cmsData = CMS_FALLBACK }: { cmsData?: any } = {}) {
  const CMS = cmsData;
  const [route, setRoute] = useState("start");
  const [cookieVisible, setCookieVisible] = useState(false);
  useEffect(() => {
    const sync = () => { setRoute((location.hash || "#start").slice(1)); window.scrollTo(0, 0); };
    sync();
    window.addEventListener("hashchange", sync);
    try { setCookieVisible(localStorage.getItem("kociamberkiCookiesAccepted") !== "yes"); } catch { setCookieVisible(true); }
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  let content;
  if (route === "start") content = <Home/>;
  else if (route === "adopcja") content = <Adoption/>;
  else if (route === "patronat") content = <CatsInNeed/>;
  else if (route === "adoptowane") content = <Memory status="adopted"/>;
  else if (route === "teczowy-most") content = <Memory status="rainbow"/>;
  else if (route === "pomoc-rzeczowa") content = <NeedCards/>;
  else if (["dom-staly", "dom-tymczasowy", "wolontariat", "kontakt"].includes(route)) content = <TextPage route={route}/>;
  else if (["ocalone-lapki", "wsparcie-finansowe", "podatek", "bazarek"].includes(route)) content = <SimpleSupport route={route}/>;
  else if (route === "polityka-prywatnosci") content = <PageHero {...CMS.pagesContent.privacy}/>;
  else content = <Home/>;
  return <CMSContext.Provider value={CMS}><Header/><main id="app" tabIndex={-1}>{content}</main><Footer/>{cookieVisible && <aside className="cookie-banner" aria-label="Informacja o cookies"><p>Używamy wyłącznie niezbędnych danych przeglądarki. <a href={sitePath("/#polityka-prywatnosci")}>Polityka prywatności</a></p><button className="button small" onClick={() => { localStorage.setItem("kociamberkiCookiesAccepted", "yes"); setCookieVisible(false); }}>Rozumiem</button></aside>}</CMSContext.Provider>;
}
