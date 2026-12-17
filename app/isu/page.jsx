import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { Stage } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "isu",
  crumb: "ISU",
  published: "2026-12-17",
  title: "Aplicație pentru ISU: amenzi la incendii și protecție civilă | JAC",
  description: "JAC pentru inspecția de prevenire ISU: 265 de fapte din Legea 307/2006, HG 537/2007, Legea 481/2004, OUG 21/2004 și Legea 59/2016, cu articolul, amenda și procesul-verbal.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Cât este amenda pentru fumat într-un loc cu pericol de incendiu?", "Între 500 și 1.000 de lei, dacă locul este stabilit prin regulament intern (art. 1 pct. 2 lit. k din HG 537/2007). Jumătatea din minim, în 15 zile, este 250 de lei."],
  ["Cât este amenda pentru lipsa autorizației de securitate la incendiu?", "Punerea în funcțiune a unei construcții fără autorizația de securitate la incendiu, când aceasta este obligatorie, se sancționează cu amendă de la 20.000 la 50.000 de lei (art. 45 pct. V lit. b din Legea 307/2006). La această faptă nu se poate plăti jumătate din minim (art. 47 alin. (6))."],
  ["Merge fără internet?", "Da. Faptele, amenzile și textele legilor sunt pe telefon."],
  ["Cum aleg profilul ISU?", "La prima pornire bifezi „ISU – inspecția de prevenire”. Dacă ai deja aplicația, îl alegi din Setări. Poți bifa mai multe structuri."],
];

export default function IsuPage() {
  return (
    <Article
      {...P}
      h1={<>JAC pentru ISU. <span className="soft">Fapta și amenda, pe loc.</span></>}
      answer={<>Pentru <b>inspecția de prevenire</b>, JAC are 265 de fapte din 5 acte: cauți după cuvânt, vezi articolul, amenda și jumătatea din minim, apoi treci fapta în procesul-verbal.</>}
      aside={<Stage front="isu-legi" back="isu-fapta" backRight priority
        frontAlt="Legile pentru ISU în JAC: Incendii, Prevenirea incendiilor, Protecția civilă, Situații de urgență și Accidente majore – Seveso."
        backAlt="O faptă din HG 537/2007 în JAC, cu articolul, amenda de la 100 la 500 de lei și plata în 15 zile." />}
      faq={FAQ}
      sources={[
        ["Legea 307/2006 privind apărarea împotriva incendiilor", `${PORTAL}73657`],
        ["HG 537/2007, contravenții la prevenirea și stingerea incendiilor", `${PORTAL}82739`],
        ["Legea 481/2004 privind protecția civilă", `${PORTAL}56923`],
        ["OUG 21/2004 privind managementul situațiilor de urgență", `${PORTAL}51410`],
        ["Legea 59/2016 privind accidentele majore (Seveso)", `${PORTAL}177654`],
      ]}
      cta="Amenda corectă, din telefon."
    >
      <section aria-labelledby="acte">
        <h2 id="acte">Ce acte ai în aplicație</h2>
        <Table
          caption="Faptele pentru ISU din JAC, pe acte normative"
          head={["Domeniu", "Act normativ", "Fapte"]}
          rows={[
            ["Incendii", "Legea 307/2006", "147"],
            ["Prevenirea incendiilor", "HG 537/2007", "57"],
            ["Accidente majore – Seveso", "Legea 59/2016", "37"],
            ["Protecția civilă", "Legea 481/2004", "17"],
            ["Situații de urgență", "OUG 21/2004", "7"],
          ]}
          foot={["Total", "5 acte", "265"]}
        />
        <p>Pe lângă ele ai faptele pe care le poți constata din alte legi, de exemplu fumatul în spații publice, mediul și deșeurile.</p>
      </section>
      <section aria-labelledby="exemple">
        <h2 id="exemple">Câteva amenzi, ca exemplu</h2>
        <Table
          caption="Exemple de amenzi la prevenirea incendiilor"
          head={["Fapta", "Amenda", "Articolul"]}
          rows={[
            ["Instalații electrice suprasolicitate", "100 – 500 lei", "Art. 1 pct. 1 lit. a, HG 537/2007"],
            ["Coșul de fum neverificat și necurățat cel puțin o dată pe an", "500 – 1.000 lei", "Art. 1 pct. 2 lit. i, HG 537/2007"],
            ["Fumatul în locuri cu pericol de incendiu", "500 – 1.000 lei", "Art. 1 pct. 2 lit. k, HG 537/2007"],
            ["Punerea în funcțiune fără autorizația de securitate la incendiu", "20.000 – 50.000 lei", "Art. 45 pct. V lit. b, Legea 307/2006"],
          ]}
        />
        <p>În 15 zile se plătește jumătate din minim, cu o excepție: faptele de la <b>art. 45 pct. V și VI din Legea 307/2006</b>, unde legea nu permite asta (art. 47 alin. (6)). Aplicația îți arată pe fiecare faptă dacă se aplică.</p>
        <p><Link className="link-arrow" href="/plata-amenda-15-zile/">Cum se plătește jumătate din minim, în 15 zile</Link></p>
      </section>
      <section aria-labelledby="restul">
        <h2 id="restul">Și restul zilei de serviciu</h2>
        <ul className="checks">
          <li><b>Turele, calculate:</b> 24/72, 12/24 cu 12/48 sau tiparul tău, cu norma și orele suplimentare.</li>
          <li><b>Canalul #ISU din chat</b>, cu colegi din toată țara.</li>
          <li><b>Mutări:</b> spui unde ești și unde vrei, iar aplicația caută colegul potrivit.</li>
        </ul>
      </section>
    </Article>
  );
}
