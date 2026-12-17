import Link from "next/link";
import { PLAY_URL } from "@/components/ui";

// One list drives the desktop links, the phone menu and the footer, so all three share the same order.
const PAGES = [
  { key: "legislatie-rutiera", href: "/legislatie-rutiera/", label: "Regim rutier" },
  { key: "legi-speciale", href: "/legi-speciale/", label: "Legi speciale" },
  { key: "ghiduri-vizuale", href: "/ghiduri-vizuale/", label: "Ghiduri vizuale" },
  { key: "shiftr", href: "/shiftr/", label: "ÎnGrafic" },
  { key: "mutari-mai", href: "/mutari-mai/", label: "Mutări MAI" },
  { key: "chat", href: "/chat/", label: "Chat" },
  { key: "ghid-operativ", href: "/ghid-operativ/", label: "Ghid operativ" },
  { key: "legislatie-penala", href: "/legislatie-penala/", label: "Penal și CPP" },
  { key: "isu", href: "/isu/", label: "Pentru ISU" },
  { key: "penitenciare", href: "/penitenciare/", label: "Pentru penitenciare" },
  { key: "mapn", href: "/mapn/", label: "Pentru militari" },
];
// pages that each answer one question; linked from the footer, from each other and from the home page
const GUIDES = [
  { key: "intrebari", href: "/intrebari/", label: "Întrebări și răspunsuri" },
  { key: "mutari-mai", href: "/mutari-mai/", label: "Cum te muți în MAI" },
  { key: "program-ture", href: "/program-ture/", label: "Calculator de ture 2027" },
  { key: "norma-ore-2027", href: "/norma-ore-2027/", label: "Norma de ore 2027" },
  { key: "punct-amenda", href: "/punct-amenda/", label: "Punctul-amendă" },
  { key: "plata-amenda-15-zile", href: "/plata-amenda-15-zile/", label: "Plata amenzii în 15 zile" },
  { key: "concurs-contraventii", href: "/concurs-contraventii/", label: "Concursul de contravenții" },
];
// the bar shows five; the phone menu and the footer show every page
const NAV = ["legislatie-rutiera", "ghiduri-vizuale", "shiftr", "mutari-mai", "chat"];
const LEGAL = [
  { href: "/legal/privacy.html", label: "Confidențialitate" },
  { href: "/legal/terms.html", label: "Termeni" },
  { href: "/legal/cookies.html", label: "Cookie-uri" },
  { href: "/legal/asistenta.html", label: "Asistență" },
  { href: "/legal/stergere-cont.html", label: "Ștergerea contului" },
];

export default function SiteHeader({ current }) {
  const here = (key) => (key === current ? { "aria-current": "page" } : {});
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="hdr">
        <div className="wrap hdr__bar">
          <Link className="brand" href="/" aria-label="JAC, pagina principală">
            <img src="/assets/img/logo-white-64.webp" width="18" height="24" alt="" />
            <span>JAC</span>
          </Link>
          <nav className="nav" aria-label="Navigare principală">
            {PAGES.filter((p) => NAV.includes(p.key)).map((p) => <Link key={p.key} href={p.href} {...here(p.key)}>{p.label}</Link>)}
          </nav>
          <a className="hdr__cta" href={PLAY_URL} rel="noopener" data-open-store="" aria-haspopup="dialog" aria-label="Descarcă JAC acum">
            <span className="hdr__cta-l">Descarcă acum</span><span className="hdr__cta-s" aria-hidden="true">Descarcă</span>
          </a>
          <div className="mnav" data-mnav="">
            <button type="button" className="mnav__btn" aria-expanded="false" aria-controls="mnav-panel">Meniu</button>
            <nav className="mnav__panel" id="mnav-panel" aria-label="Navigare pe telefon" hidden>
              <ul>
                <li><Link href="/" {...here("home")}>Pagina principală</Link></li>
                {PAGES.map((p) => <li key={p.key}><Link href={p.href} {...here(p.key)}>{p.label}</Link></li>)}
              </ul>
              <ul className="mnav__legal" aria-label="Documente">
                {LEGAL.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

export { PAGES, GUIDES, LEGAL };
