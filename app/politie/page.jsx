import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { Stage } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "politie",
  crumb: "Poliție",
  published: "2026-12-17",
  title: "Aplicație pentru polițiști: legi, amenzi și procese-verbale | JAC",
  description: "JAC pentru Poliție, ordine publică: 31 de legi speciale cu 1.839 de fapte, Codul penal, CPP și procedurile rutiere, cu articolul, amenda și procesul-verbal, și fără internet.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Cât este amenda dacă îmi expiră buletinul?", "Între 500 și 1.000 de lei, dacă nu ai cerut la timp un act nou. Cererea se depune cu cel mult 180 de zile și cu cel puțin 15 zile înainte de expirare (art. 19 alin. (2) și art. 43 lit. b din OUG 97/2005)."],
  ["În cât timp schimb buletinul după ce mi-am schimbat numele sau domiciliul?", "În 15 zile de la modificare. Altfel, amenda este între 500 și 1.000 de lei (art. 19 alin. (2) și art. 43 lit. b din OUG 97/2005)."],
  ["Are JAC și Codul penal?", "Da, pe fișe cu pedeapsa, competența și măsurile procedurale, și în text integral, împreună cu Codul de procedură penală."],
  ["Merge fără internet?", "Da. Faptele, amenzile și textele legilor sunt pe telefon."],
  ["Cum aleg profilul Poliție?", "La prima pornire bifezi „Poliție – ordine publică”. Dacă ai deja aplicația, îl alegi din Setări. Poți bifa mai multe structuri."],
];

export default function Page() {
  return (
    <Article
      {...P}
      h1={<>JAC pentru Poliție. <span className="soft">Fapta, articolul, amenda.</span></>}
      answer={<>Pentru polițiștii de <b>ordine publică</b>, JAC are 31 de legi speciale cu 1.839 de fapte, plus Codul penal și Codul de procedură penală. Cauți fapta, vezi articolul și amenda, apoi o treci în procesul-verbal.</>}
      aside={<Stage front="app-legi-speciale" back="pr-ordine" backRight priority
        frontAlt="Legile speciale pentru Poliție – ordine publică în JAC: 31 de legi și 1.839 de fapte."
        backAlt="Legea 61/1991 în JAC: fapta privind injuriile și gesturile obscene în public, cu amenda de la 200 la 1.000 de lei." />}
      faq={FAQ}
      sources={[
        ["Legea 61/1991, ordinea și liniștea publică, art. 2, 3 și 6^1", `${PORTAL}310735`],
        ["OUG 97/2005 privind evidența persoanelor și actele de identitate, art. 19 și 43", `${PORTAL}295534`],
        ["Legea 218/2002 privind Poliția Română", `${PORTAL}35841`],
      ]}
      cta="Legile tale, pe telefon."
    >
      <section aria-labelledby="legi">
        <h2 id="legi">Ce legi ai în aplicație</h2>
        <Table
          caption="Câteva dintre legile pentru Poliție din JAC"
          head={["Domeniu", "Act normativ", "Fapte"]}
          rows={[
            ["Ordine și liniște publică", "Legea 61/1991", "44"],
            ["Competiții sportive", "Legea 4/2008", "76"],
            ["Arme", "Legea 295/2004, HG 11/2018", "132"],
            ["Paza obiectivelor", "Legea 333/2003, HG 301/2012", "130"],
            ["Droguri", "Legea 143/2000, Legea 194/2011, Legea 339/2005", "36"],
            ["Străini și documente de călătorie", "OUG 194/2002, OUG 102/2005 și altele", "54"],
            ["Evidența persoanelor", "OUG 97/2005", "18"],
          ]}
        />
        <p>Mai ai violența domestică, mediul, silvicul, pirotehnicele, alegerile și alte legi. Pentru trafic, vezi <Link href="/legislatie-rutiera/">modulele de regim rutier</Link>; în aplicație poți bifa și „Poliție rutieră”.</p>
      </section>
      <section aria-labelledby="exemple">
        <h2 id="exemple">Câteva amenzi, ca exemplu</h2>
        <Table
          caption="Exemple de fapte și amenzi"
          head={["Fapta", "Amenda", "Articolul"]}
          rows={[
            ["Refuzul de a da date pentru stabilirea identității", "500 – 1.500 lei", "Art. 2 pct. 31 și art. 3 alin. (1) lit. c, Legea 61/1991"],
            ["Injurii, gesturi obscene sau amenințări în public", "200 – 1.000 lei", "Art. 2 pct. 1 și art. 3 alin. (1) lit. b, Legea 61/1991"],
            ["Tulburarea liniștii locatarilor în orele de liniște", "1.000 – 2.000 lei", "Art. 2 pct. 26 și art. 3 alin. (1) lit. c^1, Legea 61/1991"],
            ["Act de identitate nepreschimbat la timp", "500 – 1.000 lei", "Art. 19 alin. (2) și art. 43 lit. b, OUG 97/2005"],
          ]}
        />
        <p>La Legea 61/1991, în 15 zile se plătește jumătate din amenda aplicată, nu din minim. La OUG 97/2005 se aplică regula generală, jumătate din minim.</p>
        <p><Link className="link-arrow" href="/plata-amenda-15-zile/">Cum se calculează plata în 15 zile</Link></p>
      </section>
      <section aria-labelledby="restul">
        <h2 id="restul">Procese-verbale, ture și mutări</h2>
        <ul className="checks">
          <li><b><Link href="/ghid-operativ/">Ghidul operativ</Link>:</b> spețe, documentele care se întocmesc și modele de procese-verbale.</li>
          <li><b><Link href="/shiftr/">Turele</Link>, calculate:</b> norma lunii, orele suplimentare și recuperările.</li>
          <li><b><Link href="/chat/">Chatul</Link>:</b> canalul Poliției, canalul județului și chat de echipaj.</li>
          <li><b><Link href="/mutari-mai/">Mutări</Link>:</b> spui unde ești și unde vrei, iar aplicația caută colegul potrivit.</li>
        </ul>
      </section>
    </Article>
  );
}
