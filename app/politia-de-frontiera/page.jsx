import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { Stage } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "politia-de-frontiera",
  crumb: "Poliția de Frontieră",
  published: "2026-12-17",
  title: "Aplicație pentru Poliția de Frontieră: legi și amenzi | JAC",
  description: "JAC pentru Poliția de Frontieră: 28 de legi speciale cu 1.424 de fapte, de la frontiera de stat, străini și țigări fără timbru la ordine publică, cu articolul și amenda.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Cât este amenda dacă refuz controlul bagajelor la frontieră?", "Între 300 și 1.500 de lei. Aceeași amendă se aplică și dacă refuzi să te legitimezi sau să prezinți mijlocul de transport la control (art. 75 lit. d și art. 76 alin. (1) lit. d din OUG 105/2001)."],
  ["Se poate plăti jumătate din amenda pentru țigări fără timbru?", "Nu. La amenzile prevăzute de Codul fiscal nu se aplică plata a jumătate din minim în 15 zile (art. 450 din Legea 227/2015)."],
  ["Cât este amenda pentru angajarea unui străin cu ședere ilegală?", "Între 10.000 și 20.000 de lei pentru fiecare persoană identificată (art. 135 alin. (1) lit. f din OUG 194/2002)."],
  ["Merge fără internet?", "Da. Faptele, amenzile și textele legilor sunt pe telefon."],
  ["Cum aleg profilul Poliția de Frontieră?", "La prima pornire bifezi „Poliție de frontieră”. Dacă ai deja aplicația, îl alegi din Setări. Poți bifa mai multe structuri."],
];

export default function Page() {
  return (
    <Article
      {...P}
      h1={<>JAC pentru Frontieră. <span className="soft">Legile tale, primele.</span></>}
      answer={<>Pentru <b>polițiștii de frontieră</b>, JAC are 28 de legi speciale cu 1.424 de fapte. Frontiera de stat și accizele apar primele în listă, apoi ordinea publică, străinii, armele și celelalte.</>}
      aside={<Stage front="pf-legi" back="pf-frontiera" backRight priority
        frontAlt="Legile speciale pentru Poliția de Frontieră în JAC: Frontiera de stat, Accize: țigări și alcool, Legea 61/1991 și altele, în total 28 de legi și 1.424 de fapte."
        backAlt="Frontiera de stat în JAC: tragerea cu arma peste frontieră, cu articolul din OUG 105/2001 și amenda de la 500 la 5.000 de lei." />}
      faq={FAQ}
      sources={[
        ["OUG 105/2001 privind frontiera de stat, art. 75 și 76", `${PORTAL}29296`],
        ["OUG 194/2002 privind regimul străinilor, art. 134 și 135", `${PORTAL}309238`],
        ["Legea 227/2015 (Codul fiscal), titlul VIII, art. 450", `${PORTAL}316786`],
        ["OUG 104/2001 privind Poliția de Frontieră Română", `${PORTAL}29274`],
      ]}
      cta="Legile tale, pe telefon."
    >
      <section aria-labelledby="legi">
        <h2 id="legi">Ce legi ai în aplicație</h2>
        <Table
          caption="Câteva dintre legile pentru Poliția de Frontieră din JAC"
          head={["Domeniu", "Act normativ", "Fapte"]}
          rows={[
            ["Frontiera de stat", "OUG 105/2001, Legea 17/1990, Legea 191/2003, Legea 84/1992", "99"],
            ["Străini și documente de călătorie", "OUG 194/2002, OUG 102/2005 și altele", "49"],
            ["Accize: țigări și alcool", "Legea 227/2015, titlul VIII", "12"],
            ["Arme", "Legea 295/2004", "88"],
            ["Delta Dunării", "Legea 82/1993", "90"],
            ["Pescuit", "Legea 176/2024", "67"],
            ["Mărfuri periculoase (ADR)", "HG 1175/2007", "50"],
          ]}
        />
        <p>Ai și <Link href="/legislatie-rutiera/">Codul rutier</Link>, pentru punctele de trecere a frontierei, plus Codul penal și Codul de procedură penală.</p>
      </section>
      <section aria-labelledby="exemple">
        <h2 id="exemple">Câteva amenzi, ca exemplu</h2>
        <Table
          caption="Exemple de fapte și amenzi"
          head={["Fapta", "Amenda", "Articolul"]}
          rows={[
            ["Refuzul de a te legitima sau de a prezenta bagajele la control", "300 – 1.500 lei", "Art. 75 lit. d și art. 76 alin. (1) lit. d, OUG 105/2001"],
            ["Accesul fără documente și fără aprobare în fâșia de protecție a frontierei", "100 – 1.000 lei", "Art. 75 lit. f și art. 76 alin. (1) lit. e, OUG 105/2001"],
            ["Deteriorarea semnelor de frontieră", "500 – 5.000 lei", "Art. 75 lit. a și art. 76 alin. (1) lit. a, OUG 105/2001"],
            ["Primirea la muncă a unui străin cu ședere ilegală", "10.000 – 20.000 lei", "Art. 134 pct. 17 și art. 135 alin. (1) lit. f, OUG 194/2002"],
          ]}
        />
        <p>La aceste fapte se plătește jumătate din minim, în 15 zile. La amenzile din Codul fiscal, de exemplu pentru țigări fără timbru, această posibilitate nu există (art. 450 din Legea 227/2015).</p>
        <p><Link className="link-arrow" href="/plata-amenda-15-zile/">Cum se calculează plata în 15 zile</Link></p>
      </section>
      <section aria-labelledby="restul">
        <h2 id="restul">Procese-verbale, ture și mutări</h2>
        <ul className="checks">
          <li><b><Link href="/ghid-operativ/">Ghidul operativ</Link>:</b> spețe, documentele care se întocmesc și modele de procese-verbale.</li>
          <li><b><Link href="/shiftr/">Turele</Link>, calculate:</b> norma lunii, orele suplimentare și recuperările.</li>
          <li><b><Link href="/chat/">Chatul</Link>:</b> canalul Poliției de Frontieră, canalul județului și chat de echipaj.</li>
          <li><b><Link href="/mutari-mai/">Mutări</Link>:</b> spui unde ești și unde vrei, iar aplicația caută colegul potrivit.</li>
        </ul>
      </section>
    </Article>
  );
}
