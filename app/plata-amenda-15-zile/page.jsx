import Link from "next/link";
import Article, { PORTAL } from "@/components/Article";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "plata-amenda-15-zile",
  crumb: "Plata în 15 zile",
  title: "Plata amenzii în 15 zile: jumătate din minim | JAC",
  description: "Ai 15 zile de la înmânarea sau comunicarea procesului-verbal ca să plătești jumătate din minimul amenzii. Cum se calculează suma, de când curge termenul și ce spune legea.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Mai există termenul de 48 de ore?", "Nu. Legea 203/2018 a abrogat dispozițiile care prevedeau un termen mai scurt decât cele 15 zile din OG 2/2001 pentru plata a jumătate din minim."],
  ["Plătesc jumătate din amenda primită?", "De regulă, nu. Plătești jumătate din minimul prevăzut de lege pentru faptă, chiar dacă ai primit o amendă mai mare. La câteva legi, de exemplu Legea 61/1991 și Legea 60/1991, se plătește însă jumătate din amenda aplicată."],
  ["De când curg cele 15 zile?", "De la data la care ai primit procesul-verbal în mână sau de la data la care ți-a fost comunicat."],
  ["Unde se plătește amenda?", "Online sau la instituțiile abilitate, în funcție de bugetul la care se face venit: de stat ori local. Amenzile cuvenite bugetelor locale se pot plăti la casieriile din orice localitate, nu doar din cea de domiciliu."],
  ["În cât timp pot contesta procesul-verbal?", "Tot în 15 zile de la înmânare sau comunicare, prin plângere."],
];

export default function PlataPage() {
  return (
    <Article
      {...P}
      h1={<>Plata în 15 zile: <span className="soft">jumătate din minim.</span></>}
      answer={<>Contravenientul poate plăti <b>jumătate din minimul amenzii</b> în cel mult 15 zile de la înmânarea sau comunicarea procesului-verbal. La câteva legi se plătește jumătate din amenda aplicată.</>}
      faq={FAQ}
      sources={[
        ["OG 2/2001 privind regimul juridic al contravențiilor, art. 16, 28 și 31", `${PORTAL}307794`],
        ["Legea 203/2018, art. 25 alin. (1)", `${PORTAL}203115`],
        ["Legea 61/1991, art. 6^1", `${PORTAL}310735`],
        ["Legea 60/1991, art. 27^1", `${PORTAL}1532`],
        ["Legea 333/2003, art. 63^1", `${PORTAL}45134`],
        ["Legea 227/2015 (Codul fiscal), art. 450", `${PORTAL}316786`],
      ]}
      cta="Suma redusă, gata calculată."
    >
      <section aria-labelledby="calcul">
        <h2 id="calcul">Cum se calculează</h2>
        <p className="art__formula mono">minimul prevăzut de lege ÷ 2 = suma de plată în 15 zile</p>
        <p>Exemplu: o contravenție rutieră din clasa a III-a se sancționează cu 6 până la 8 puncte-amendă, adică între 1.297,50 și 1.730 de lei. Dacă agentul aplică 1.730 de lei, suma redusă rămâne <b>648,75 lei</b>, jumătate din 1.297,50.</p>
        <p>Vezi <Link href="/punct-amenda/">valoarea punctului-amendă și tabelul pe clase</Link>.</p>
      </section>
      <section aria-labelledby="pv">
        <h2 id="pv">Ce se scrie în procesul-verbal</h2>
        <p>Posibilitatea de a plăti jumătate din minim în 15 zile se menționează în procesul-verbal, împreună cu termenul de contestare și instanța la care se depune plângerea.</p>
      </section>
      <section aria-labelledby="exceptie">
        <h2 id="exceptie">Când se plătește jumătate din amenda aplicată</h2>
        <p>La unele legi, suma redusă se calculează din amenda scrisă în procesul-verbal, nu din minim. Exemplu: la o amendă de 800 de lei dată în baza Legii 61/1991 plătești 400 de lei, deși minimul faptei poate fi de 200. Regula se aplică la:</p>
        <ul className="checks">
          <li><b>Legea 61/1991</b>, ordinea și liniștea publică: faptele de la art. 2, cu excepția celei de la pct. 6 (art. 6^1).</li>
          <li><b>Legea 60/1991</b>, adunările publice: faptele de la art. 26 (art. 27^1).</li>
          <li><b>Legea 333/2003</b>, paza obiectivelor: faptele de la art. 58 (art. 63^1).</li>
          <li><b>Legea 295/2004</b>, arme și muniții: faptele de la art. 129 (art. 132).</li>
          <li><b>Legea 126/1995</b>, explozivi și pirotehnice: faptele de la art. 38 alin. (1) (art. 39).</li>
          <li><b>OUG 34/2008</b>, sistemul 112: faptele de la art. 32 alin. (1) lit. c) și d).</li>
        </ul>
      </section>
      <section aria-labelledby="fara">
        <h2 id="fara">Alte excepții</h2>
        <p>La amenzile prevăzute de <b>Codul fiscal</b>, de exemplu pentru țigări fără timbru, plata redusă în 15 zile nu se aplică (art. 450 din Legea 227/2015).</p>
        <p>La amenzile privind autorizarea construcțiilor și urbanismul, reducerea se calculează din amenda aplicată, nu din minim. Nu se aplică lucrărilor făcute fără autorizația cerută de lege sau cu încălcarea ei.</p>
        <p>La apărarea împotriva incendiilor, jumătatea din minim nu se aplică faptelor grave de la art. 45 pct. V și VI din Legea 307/2006, de exemplu punerea în funcțiune fără autorizația de securitate la incendiu (art. 47 alin. (6)).</p>
      </section>
    </Article>
  );
}
