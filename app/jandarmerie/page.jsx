import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { Stage } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "jandarmerie",
  crumb: "Jandarmerie",
  published: "2026-12-17",
  title: "Aplicație pentru jandarmi: legi, amenzi și procese-verbale | JAC",
  description: "JAC pentru Jandarmerie: 24 de legi speciale cu 1.216 fapte, de la ordine publică și adunări la competiții sportive, arme și silvic, cu articolul, amenda și procesul-verbal.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Cât este amenda pentru o adunare publică nedeclarată?", "Între 1.000 și 10.000 de lei. Se sancționează, după caz, organizatorii sau persoanele fizice responsabile de conducerea adunării (art. 26 din Legea 60/1991)."],
  ["Cu cât timp înainte se declară o adunare publică?", "Cu cel puțin 3 zile înainte, printr-o declarație scrisă depusă la primăria localității în care are loc (art. 7 din Legea 60/1991)."],
  ["Ce risc dacă intru pe teren în timpul meciului?", "Amendă între 500 și 1.500 de lei sau 120–200 de ore de activități în folosul comunității, plus interzicerea accesului la competițiile de același gen timp de un an (art. 22 lit. d din Legea 4/2008)."],
  ["Merge fără internet?", "Da. Faptele, amenzile și textele legilor sunt pe telefon."],
  ["Cum aleg profilul Jandarmerie?", "La prima pornire bifezi „Jandarmerie”. Dacă ai deja aplicația, îl alegi din Setări. Poți bifa mai multe structuri."],
];

export default function Page() {
  return (
    <Article
      {...P}
      h1={<>JAC pentru Jandarmerie. <span className="soft">Legile tale, cu amenda.</span></>}
      answer={<>Pentru <b>jandarmi</b>, JAC are 24 de legi speciale cu 1.216 fapte: ordine publică, adunări, competiții sportive, arme, silvic și mediu. Vezi articolul, amenda și plata în 15 zile, apoi treci fapta în procesul-verbal.</>}
      aside={<Stage front="jr-legi" back="jr-adunari" backRight priority
        frontAlt="Legile speciale pentru Jandarmerie în JAC: Legea 61/1991, Legea 60/1991, Legea 4/2008, OUG 55/2002, Legea 349/2002 și altele, în total 24 de legi și 1.216 fapte."
        backAlt="Legea 60/1991 în JAC: ghidul „Adunări publice”, apoi fapta privind adunările nedeclarate, cu amenda de la 1.000 la 10.000 de lei." />}
      faq={FAQ}
      sources={[
        ["Legea 61/1991, ordinea și liniștea publică, art. 2, 3 și 6^1", `${PORTAL}310735`],
        ["Legea 60/1991, adunările publice, art. 7, 26 și 27^1", `${PORTAL}1532`],
        ["Legea 4/2008, violența la competițiile sportive, art. 20 și 22", `${PORTAL}88568`],
        ["Legea 550/2004 privind Jandarmeria Română", `${PORTAL}57610`],
      ]}
      cta="Legile tale, pe telefon."
    >
      <section aria-labelledby="legi">
        <h2 id="legi">Ce legi ai în aplicație</h2>
        <Table
          caption="Cele mai folosite legi pentru Jandarmerie din JAC"
          head={["Domeniu", "Act normativ", "Fapte"]}
          rows={[
            ["Ordine și liniște publică", "Legea 61/1991", "44"],
            ["Adunări publice", "Legea 60/1991", "10"],
            ["Competiții sportive", "Legea 4/2008", "76"],
            ["Paza obiectivelor", "Legea 333/2003, HG 301/2012", "130"],
            ["Arme", "Legea 295/2004", "88"],
            ["Silvic", "Legea 171/2010, Codul silvic", "89"],
          ]}
        />
        <p>Mai ai pescuitul, vânătoarea, câinii periculoși, fumatul, picnicul, mediul și alte legi, plus Codul penal și Codul de procedură penală. Aplicația îți arată doar faptele pe care le poți constata; cu „Vezi tot” le deschizi și pe celelalte.</p>
      </section>
      <section aria-labelledby="exemple">
        <h2 id="exemple">Câteva amenzi, ca exemplu</h2>
        <Table
          caption="Exemple de fapte și amenzi"
          head={["Fapta", "Amenda", "Articolul"]}
          rows={[
            ["Adunare publică nedeclarată, neînregistrată sau interzisă", "1.000 – 10.000 lei", "Art. 26 alin. (1) lit. a, Legea 60/1991"],
            ["Pătrunderea fără drept pe suprafața de joc", "500 – 1.500 lei", "Art. 20 lit. x și art. 22 lit. d, Legea 4/2008"],
            ["Injurii, gesturi obscene sau amenințări în public", "200 – 1.000 lei", "Art. 2 pct. 1 și art. 3 alin. (1) lit. b, Legea 61/1991"],
            ["Tulburarea liniștii locatarilor în orele de liniște", "1.000 – 2.000 lei", "Art. 2 pct. 26 și art. 3 alin. (1) lit. c^1, Legea 61/1991"],
          ]}
        />
        <p>La Legile 61/1991 și 60/1991, în 15 zile se plătește jumătate din amenda aplicată, nu din minim. La Legea 4/2008 se aplică regula generală, jumătate din minim.</p>
        <p><Link className="link-arrow" href="/plata-amenda-15-zile/">Cum se calculează plata în 15 zile</Link></p>
      </section>
      <section aria-labelledby="restul">
        <h2 id="restul">Procese-verbale, ture și mutări</h2>
        <ul className="checks">
          <li><b><Link href="/ghid-operativ/">Ghidul operativ</Link>:</b> spețe, documentele care se întocmesc și modele de procese-verbale.</li>
          <li><b><Link href="/shiftr/">Turele</Link>, calculate:</b> norma lunii, orele suplimentare și recuperările.</li>
          <li><b><Link href="/chat/">Chatul</Link>:</b> canalul Jandarmeriei, canalul județului și chat de echipaj.</li>
          <li><b><Link href="/mutari-mai/">Mutări</Link>:</b> spui unde ești și unde vrei, iar aplicația caută colegul potrivit.</li>
        </ul>
      </section>
    </Article>
  );
}
