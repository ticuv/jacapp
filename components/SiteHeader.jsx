import Link from "next/link";
import { PLAY_URL } from "@/components/ui";

// These groups drive the desktop bar, the phone menu and the footer, so all three share the same names and order.
const UNITS = [
  { key: "jandarmerie", href: "/jandarmerie/", label: "Jandarmerie" },
  { key: "politie", href: "/politie/", label: "Poliție" },
  // the traffic police's page is the fines page, listed again under "Ce face", where it is marked as current
  { key: "politia-rutiera", href: "/legislatie-rutiera/", label: "Poliția Rutieră" },
  { key: "politia-de-frontiera", href: "/politia-de-frontiera/", label: "Poliția de Frontieră" },
  { key: "isu", href: "/isu/", label: "ISU" },
  { key: "penitenciare", href: "/penitenciare/", label: "Penitenciare (ANP)" },
  { key: "mapn", href: "/mapn/", label: "Armată (MApN)" },
];
const PAGES = [
  { key: "legislatie-rutiera", href: "/legislatie-rutiera/", label: "Amenzi rutiere" },
  { key: "legi-speciale", href: "/legi-speciale/", label: "Legi speciale" },
  { key: "legislatie-penala", href: "/legislatie-penala/", label: "Codul penal și CPP" },
  { key: "ghid-operativ", href: "/ghid-operativ/", label: "Ghid operativ" },
  { key: "ghiduri-vizuale", href: "/ghiduri-vizuale/", label: "Ghiduri cu poze" },
  { key: "shiftr", href: "/shiftr/", label: "Ture (ÎnGrafic)" },
  { key: "chat", href: "/chat/", label: "Chat" },
  { key: "mutari-mai", href: "/mutari-mai/", label: "Mutări MAI" },
];
// pages that each answer one question; linked from the footer, from each other and from the home page
const GUIDES = [
  { key: "intrebari", href: "/intrebari/", label: "Întrebări și răspunsuri" },
  { key: "program-ture", href: "/program-ture/", label: "Calculator de ture 2027" },
  { key: "norma-ore-2027", href: "/norma-ore-2027/", label: "Norma de ore 2027" },
  { key: "punct-amenda", href: "/punct-amenda/", label: "Punctul-amendă" },
  { key: "plata-amenda-15-zile", href: "/plata-amenda-15-zile/", label: "Plata amenzii în 15 zile" },
  { key: "concurs-contraventii", href: "/concurs-contraventii/", label: "Concursul de contravenții" },
];
const GROUPS = [["Structura ta", UNITS], ["Ce face", PAGES], ["Răspunsuri", GUIDES]];
// the bar shows five and the structures; the phone menu and the footer show every page
const NAV = ["legislatie-rutiera", "legi-speciale", "shiftr", "chat", "mutari-mai"];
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
            <Link href="/#structuri" {...(UNITS.some((u) => u.key === current) ? { "aria-current": "true" } : {})}>Structura ta</Link>
          </nav>
          <a className="hdr__cta" href={PLAY_URL} rel="noopener" data-open-store="" aria-haspopup="dialog" aria-label="Descarcă JAC acum">
            <span className="hdr__cta-l">Descarcă acum</span><span className="hdr__cta-s" aria-hidden="true">Descarcă</span>
          </a>
          <div className="mnav" data-mnav="">
            <button type="button" className="mnav__btn" aria-expanded="false" aria-controls="mnav-panel">Meniu</button>
            <nav className="mnav__panel" id="mnav-panel" aria-label="Navigare pe telefon" hidden>
              {GROUPS.map(([name, pages]) => (
                <div className="mnav__group" key={name}>
                  <p className="mnav__name">{name}</p>
                  <ul aria-label={name}>
                    {pages.map((p) => <li key={p.key}><Link href={p.href} {...here(p.key)}>{p.label}</Link></li>)}
                  </ul>
                </div>
              ))}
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

export { GROUPS, GUIDES, LEGAL };
