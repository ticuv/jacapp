import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { JsonLd } from "@/components/Article";
import { crumbsLd } from "@/lib/seo";
import SiteFooter from "@/components/SiteFooter";
import PageEffects from "@/components/PageEffects";
import { FACTS as F, Stage, Chip, MainCta, CtaBand, Disclaimer } from "@/components/ui";

export const metadata = {
  title: "Codul penal și CPP offline, plus 122 de acte integrale | JAC",
  description: "Legislația penală din JAC, offline: 4 module și 1.369 de articole. Infracțiunile cu pedeapsa, competența și măsurile, partea generală, procedura operativă și Codul de procedură penală integral. Plus 122 de acte normative în text complet, peste 9.800 de articole.",
  alternates: { canonical: "https://aplicatiajac.ro/legislatie-penala/" },
  openGraph: { title: "Codul penal și CPP integral în JAC", url: "https://aplicatiajac.ro/legislatie-penala/", siteName: "JAC", locale: "ro_RO", type: "website", images: [{ url: "https://aplicatiajac.ro/assets/img/og-jac-2026-11.jpg", width: 1200, height: 630 }] },
};

const ACTS = [
  { g: "Coduri", items: [["Codul penal", "Legea nr. 286/2009"], ["Codul de procedură penală", "Legea nr. 135/2010"], ["Codul silvic", "Legea nr. 331/2024"], ["Codul aerian", "Legea nr. 21/2020"]] },
  {
    g: "Legi", items: [
      ["Legea nr. 3/2000", "referendumul"], ["Legea nr. 4/2008", "competiții și jocuri sportive"], ["Legea nr. 33/2007", "alegerile pentru Parlamentul European"],
      ["Legea nr. 38/2003", "transportul în regim de taxi"], ["Legea nr. 54/2012", "activitățile de picnic"], ["Legea nr. 60/1991", "adunările publice"],
      ["Legea nr. 61/1991", "ordinea și liniștea publică"], ["Legea nr. 115/2015", "alegerile locale"], ["Legea nr. 126/1995", "regimul materiilor explozive"],
      ["Legea nr. 132/2017", "asigurarea RCA"], ["Legea nr. 143/2000", "traficul și consumul de droguri"], ["Legea nr. 145/2014", "piața produselor agricole"],
      ["Legea nr. 171/2010", "contravențiile silvice"], ["Legea nr. 176/2024", "pescuitul și resursa acvatică vie"], ["Legea nr. 194/2011", "produse cu efecte psihoactive"],
      ["Legea nr. 203/2018", "plata amenzilor contravenționale"], ["Legea nr. 205/2004", "protecția animalelor"], ["Legea nr. 208/2015", "alegerea Senatului și a Camerei Deputaților"],
      ["Legea nr. 217/2003", "violența domestică"], ["Legea nr. 226/2023", "tarifele rutiere (rovinieta)"], ["Legea nr. 280/2023", "parcarea pentru gravide și părinți cu copii mici"],
      ["Legea nr. 295/2004", "regimul armelor și munițiilor"], ["Legea nr. 333/2003", "paza obiectivelor, bunurilor și valorilor"], ["Legea nr. 339/2005", "plantele și substanțele stupefiante și psihotrope"],
      ["Legea nr. 349/2002", "consumul produselor din tutun"], ["Legea nr. 365/2002", "comerțul electronic"], ["Legea nr. 370/2004", "alegerea Președintelui României"],
      ["Legea nr. 407/2006", "vânătoarea și fondul cinegetic"], ["Legea nr. 448/2006", "drepturile persoanelor cu handicap"], ["Legea nr. 550/2004", "Jandarmeria Română"],
      ["Legea nr. 218/2002", "Poliția Română"], ["Legea nr. 360/2002", "statutul polițistului"], ["Legea nr. 145/2019", "statutul polițiștilor de penitenciare"],
      ["Legea nr. 254/2013", "executarea pedepselor"], ["Legea nr. 23/2016", "uzul de armă în penitenciare"], ["Legea nr. 80/1995", "statutul cadrelor militare"],
      ["Legea nr. 384/2006", "statutul soldaților și gradaților profesioniști"], ["Legea nr. 17/1996", "uzul de armă"], ["Legea nr. 307/2006", "apărarea împotriva incendiilor"],
      ["Legea nr. 481/2004", "protecția civilă"], ["Legea nr. 59/2016", "accidentele majore (Seveso)"], ["Legea nr. 17/1990", "apele maritime și marea teritorială"],
      ["Legea nr. 191/2003", "infracțiunile la transportul naval"], ["Legea nr. 84/1992", "zonele libere"], ["Legea nr. 248/2005", "circulația românilor în străinătate"],
      ["Legea nr. 119/1996", "actele de stare civilă"], ["Legea nr. 76/2023", "semnalările SIS"], ["Legea nr. 487/2002", "sănătatea mintală"],
      ["Legea nr. 182/2002", "informațiile clasificate"], ["Legea nr. 51/1991", "securitatea națională"], ["Legea nr. 535/2004", "combaterea terorismului"],
      ["Legea nr. 8/1996", "dreptul de autor"], ["Legea nr. 227/2015", "Codul fiscal, titlul VIII (accize)"], ["Legea nr. 82/1993", "Delta Dunării"], ["Legea nr. 270/2017", "legea prevenirii"],
    ],
  },
  {
    g: "Ordonanțe și hotărâri", items: [
      ["OUG nr. 195/2002", "circulația pe drumurile publice"], ["HG nr. 1391/2006", "regulamentul OUG 195/2002"], ["OG nr. 2/2001", "regimul juridic al contravențiilor"],
      ["OG nr. 55/2002", "munca în folosul comunității"], ["OUG nr. 34/2008", "sistemul 112"], ["OUG nr. 55/2002", "câinii periculoși sau agresivi"],
      ["OUG nr. 97/2005", "evidența și actele de identitate"], ["OUG nr. 49/2019", "transportul alternativ (ride-sharing)"], ["OG nr. 27/2011", "transporturile rutiere"],
      ["OG nr. 43/1997", "regimul drumurilor"], ["OG nr. 37/2007", "timpii de conducere și tahograful"], ["HG nr. 1317/2023", "contravențiile la normele UE din transportul rutier"],
      ["HG nr. 530/2026", "suspendarea permisului pentru amenzi neplătite"], ["Normele HG nr. 530/2026", "procedura de suspendare, la organul fiscal local"],
      ["OUG nr. 195/2005", "protecția mediului"], ["OUG nr. 92/2021", "regimul deșeurilor"], ["OG nr. 2/2021", "depozitarea deșeurilor"], ["HG nr. 1061/2008", "transportul deșeurilor"],
      ["OUG nr. 155/2001", "câinii fără stăpân"], ["HG nr. 1059/2013", "hotărârea de aprobare a normelor OUG 155/2001"], ["Normele HG nr. 1059/2013", "de aplicare a OUG 155/2001"],
      ["HG nr. 984/2005", "contravențiile sanitar-veterinare"], ["HG nr. 11/2018", "hotărârea de aprobare a normelor Legii 295/2004"], ["Normele HG nr. 11/2018", "de aplicare a Legii 295/2004"],
      ["HG nr. 301/2012", "hotărârea de aprobare a normelor Legii 333/2003"], ["Normele HG nr. 301/2012", "de aplicare a Legii 333/2003"],
      ["HG nr. 643/2020", "dronele (regulamentele UE 2019/945 și 2019/947)"], ["HG nr. 859/2021", "autorizarea zborurilor în spațiul aerian"], ["HG nr. 1102/2014", "articolele pirotehnice"],
      ["HG nr. 954/2001", "avizarea jocurilor de artificii"], ["HG nr. 146/2026", "salariul minim (punctul-amendă)"],
      ["OUG nr. 105/2001", "frontiera de stat"], ["OUG nr. 104/2001", "Poliția de Frontieră Română"], ["OUG nr. 194/2002", "regimul străinilor"], ["OUG nr. 102/2005", "circulația cetățenilor UE"],
      ["OUG nr. 21/2004", "managementul situațiilor de urgență"], ["HG nr. 537/2007", "contravențiile la prevenirea incendiilor"], ["OUG nr. 78/2016", "organizarea DIICOT"],
      ["OUG nr. 19/2006", "plaja Mării Negre"], ["HG nr. 452/2003", "agrementul nautic"], ["HG nr. 1136/2007", "hotărârea de aprobare a normelor salvamar"], ["Normele HG nr. 1136/2007", "serviciile salvamar"],
      ["HG nr. 585/2002", "hotărârea de aprobare a standardelor"], ["Standardele HG nr. 585/2002", "protecția informațiilor clasificate"], ["OUG nr. 34/2013", "pajiștile permanente"],
      ["Normele HG nr. 1175/2007", "transportul mărfurilor periculoase"], ["OUG nr. 190/2000", "metalele prețioase"], ["HG nr. 33/2018", "contravențiile din legea prevenirii"],
      ["HG nr. 157/2016", "hotărârea de aprobare a regulamentului"], ["Regulamentul HG nr. 157/2016", "de aplicare a Legii 254/2013"],
    ],
  },
  {
    g: "Ordine și regulamente", items: [
      ["Ordinul nr. 58/2024", "procedurile de lucru SIS"], ["Ordinul nr. 14/2018", "ordinul de aprobare"], ["Regulamentul Ordinului nr. 14/2018", "centrele de reținere și arestare preventivă"],
      ["Ordinul nr. 4.800/2018", "ordinul de aprobare"], ["Regulamentul Ordinului nr. 4.800/2018", "siguranța locurilor de deținere"],
      ["Ordinul nr. 64/2013", "ordinul de aprobare"], ["Regulamentul Ordinului nr. 64/2013", "disciplina militară"],
      ["Ordinul nr. 205/2026", "ordinul de aprobare"], ["Regulamentul Ordinului nr. 205/2026", "uniformele militare"],
      ["Normele Ordinului nr. 488/2016", "de aplicare a Legii 487/2002"], ["Ordinul nr. 1613/2026", "transportul ocazional de produse accizabile"],
      ["Normele Ordinului nr. 105/2016", "scutirile de accize și TVA la import"], ["Regulamentul (UE) 2019/947", "operarea dronelor"],
    ],
  },
];

export default function PenalPage() {
  const total = ACTS.reduce((n, a) => n + a.items.length, 0);
  return (
    <>
      <SiteHeader current="legislatie-penala" />
      <main id="continut">
        <JsonLd data={{ "@context": "https://schema.org", ...crumbsLd("legislatie-penala", "Codul penal și CPP") }} />
        <section className="phero">
          <div className="wrap split">
            <div className="copy">
              <ol className="crumbs" aria-label="Unde ești"><li><Link href="/">Acasă</Link></li><li aria-current="page">Codul penal și CPP</li></ol>
              <p className="eyebrow" data-r="">Legislație penală · {F.penalModules} module · {F.penalArticole} articole</p>
              <h1 className="h1" data-r="">Fapta, pedeapsa, <span className="soft">competența.</span></h1>
              <p className="lead" data-r="">Codul penal și Codul de procedură penală, în forma în vigoare. Pe fiecare fișă de infracțiune: descrierea faptei, pedeapsa, acțiunea penală, competența și măsurile procedurale.</p>
              <div className="btns" data-r=""><MainCta /><a className="btn btn--glass" href="#integrale">Cele {total} de acte integrale</a></div>
            </div>
            <Stage
              front="app-penal-module"
              back="app-penal-fisa"
              backAlt="Fișa de infracțiune pentru furt, art. 228 alin. (1) Cod penal, cu pedeapsa de la 6 luni la 3 ani sau amendă."
              backRight
              priority
              frontAlt="Secțiunea Legislație penală din JAC: 4 module și 1.369 de articole: Codul penal – Infracțiuni (525), Codul penal – Partea generală (188), Procedură penală – Operativ (15) și Codul de procedură penală, Legea 135/2010, textul integral pe articole (641)."
            >
              <Chip pos="tl" k="Module">4</Chip>
              <Chip pos="br" tone="blue" k="Articole">1.369</Chip>
            </Stage>
          </div>
        </section>

        <section className="sec sec--tight" aria-labelledby="mod-title">
          <div className="wrap">
            <div className="sec__head">
              <p className="eyebrow" data-r="">Modulele</p>
              <h2 id="mod-title" className="h2" data-r="">Patru module penale.</h2>
            </div>
            <ul className="tiles tiles--4">
              <li className="tile glass" data-r=""><span className="tile__n">525</span><h3>Codul penal: Infracțiuni</h3><p>Partea specială, cu descrierea faptei, pedeapsa, competența și măsurile pe fiecare fișă.</p></li>
              <li className="tile glass" data-r="" style={{ "--d": 1 }}><span className="tile__n">188</span><h3>Codul penal: Partea generală</h3><p>Instituțiile și regulile de bază.</p></li>
              <li className="tile glass" data-r="" style={{ "--d": 2 }}><span className="tile__n">15</span><h3>Procedură penală: Operativ</h3><p>Măsuri procesuale, percheziții, flagrant.</p></li>
              <li className="tile glass" data-r="" style={{ "--d": 3 }}><span className="tile__k">Nou</span><span className="tile__n">641</span><h3>Codul de procedură penală</h3><p>Legea 135/2010, textul integral pe articole.</p></li>
            </ul>
          </div>
        </section>

        <section className="sec" aria-labelledby="fisa-title">
          <div className="wrap split split--flip">
            <div className="copy">
              <p className="eyebrow" data-r="">Fișa de infracțiune</p>
              <h2 id="fisa-title" className="h2" data-r="">Exemplu: <span className="soft">furtul.</span></h2>
              <ol className="anat">
                <li className="glass" data-r=""><b>Încadrarea juridică</b>: art. 228 alin. (1) Cod penal.</li>
                <li className="glass" data-r="" style={{ "--d": 1 }}><b>Descrierea faptei</b>, din textul legii.</li>
                <li className="glass" data-r="" style={{ "--d": 2 }}><b>Pedeapsa</b>: închisoare de la 6 luni la 3 ani sau amendă.</li>
                <li className="glass" data-r="" style={{ "--d": 3 }}><b>Acțiunea penală</b> (din oficiu sau la plângere) și amenda alternativă.</li>
                <li className="glass" data-r="" style={{ "--d": 4 }}><b>Competența și măsurile procedurale</b> din CPP.</li>
              </ol>
            </div>
            <div>
              <Stage
                front="app-penal-fisa"
                back="app-cpp-integral"
                backAlt="Codul de procedură penală integral în JAC: 641 de articole, începând cu art. 1, normele de procedură penală și scopul acestora."
                frontAlt="Fișa de infracțiune din JAC pentru furt, forma de bază: încadrarea juridică art. 228 alin. (1) Cod penal, descrierea faptei, pedeapsa de la 6 luni la 3 ani sau amendă, acțiunea din oficiu, amenda alternativă și secțiunea Competență și măsuri procedurale (CPP)."
              >
                <Chip pos="tl" k="Încadrare">Art. 228 (1) CP</Chip>
                <Chip pos="mr" tone="red" k="Pedeapsa">6 luni – 3 ani</Chip>
                <Chip pos="bl" k="Acțiune">Din oficiu</Chip>
              </Stage>
            </div>
          </div>
        </section>

        <section className="sec sec--tight" id="integrale" aria-labelledby="int-title">
          <div className="wrap">
            <div className="split" style={{ alignItems: "end", marginBottom: "clamp(32px, 6vw, 56px)" }}>
              <div className="sec__head" style={{ marginBottom: 0 }}>
                <p className="eyebrow" data-r="">Legislație integrală</p>
                <h2 id="int-title" className="h2" data-r="">{total} de acte, <span className="soft">în text integral.</span></h2>
                <p className="lead" data-r="">Coduri și acte normative cu tot textul, peste 9.800 de articole, salvate pe telefon și aduse la zi de pe Portalul Legislativ. Cauți după denumire sau direct în conținutul articolelor, iar din fișe și din ghiduri ajungi direct la articolul citat.</p>
              </div>
              <Stage
                front="app-text-integral"
                frontAlt="Legislația integrală din JAC: grupa Coduri, cu Codul aerian (Legea 21/2020, 136 de articole), Codul silvic (Legea 331/2024, 163 de articole), Codul penal (Legea 286/2009, 459 de articole), Codul de procedură penală (Legea 135/2010, 641 de articole), apoi legile, de la Legea 126/1995 și Codul de procedură penală (Legea 135/2010)."
              >
                <Chip pos="tl" tone="blue" k="Text integral">{total} de acte</Chip>
                <Chip pos="br" k="Căutare">în articole</Chip>
              </Stage>
            </div>
            <div className="acts">
              {ACTS.map((a, i) => (
                <section key={a.g} className="glass" data-r="" style={{ "--d": i }} aria-label={a.g}>
                  <h3>{a.g}<span>{a.items.length}</span></h3>
                  <ul>{a.items.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ul>
                </section>
              ))}
            </div>
            <div style={{ marginTop: 28 }} data-r=""><Disclaimer /></div>
          </div>
        </section>

        <CtaBand title="Codurile, în text integral, offline." />
      </main>
      <SiteFooter />
      <PageEffects page="legislatie-penala" />
    </>
  );
}
