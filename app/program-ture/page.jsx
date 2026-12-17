import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { Quote } from "@/components/Reviews";
import ShiftCalc from "@/components/ShiftCalc";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "program-ture",
  crumb: "Program de ture",
  title: "Program ture 12/24, 12/48, 24/72: calculator de ore 2027 | JAC",
  description: "Calculează-ți turele pe 2027: alegi tiparul (12/24, 12/48, 24/72 sau 24/48) și prima tură, apoi vezi calendarul lunii, orele lucrate, norma și orele peste normă.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Ce înseamnă program 12/24 cu 12/48?", "Lucrezi 12 ore de zi, ai 24 de ore libere, lucrezi 12 ore de noapte, apoi ai 48 de ore libere. Ciclul se reia la 4 zile: zi, noapte, liber, liber."],
  ["Câte ore pe lună se lucrează la 12/24 cu 12/48?", "În medie 42 de ore pe săptămână, adică 180 de ore într-o lună de 30 de zile. Norma unei luni cu 20 de zile lucrătoare este de 160 de ore."],
  ["Câte ore pe lună se lucrează la 24/72?", "Tot 42 de ore pe săptămână în medie, adică aproximativ 180 de ore la 30 de zile: o tură de 24 de ore la fiecare 4 zile."],
  ["Cum se calculează orele suplimentare la ture?", "Scazi norma lunii din orele lucrate. Norma este numărul de zile lucrătoare înmulțit cu 8 ore, fără sărbătorile legale care cad de luni până vineri."],
  ["Cum se numără o tură de noapte care trece în altă lună?", "Orele se împart la miezul nopții. Dintr-o tură 19:00–07:00 începută în ultima zi a lunii, 5 ore intră în luna aceea și 7 ore în luna următoare."],
  ["Există o aplicație care face automat programul de ture?", "Da. ÎnGrafic, planificatorul din aplicația JAC, pune turele până la sfârșitul anului după tiparul ales și calculează norma, orele peste normă, alarmele și raportul PDF lunar."],
];

export default function ProgramTurePage() {
  return (
    <Article
      {...P}
      h1={<>Programul de ture, <span className="soft">calculat pe 2027.</span></>}
      answer={<>Alegi tiparul și data primei ture. Vezi imediat calendarul lunii, <b>orele lucrate, norma și orele peste normă</b>.</>}
      faq={FAQ}
      sources={[
        ["Codul muncii (Legea 53/2003), art. 112, 114, 115, 120–123, 125, 126 și 139", `${PORTAL}309240`],
        ["Legea 360/2002 privind Statutul polițistului, art. 39", `${PORTAL}36819`],
      ]}
      cta="Programul pe tot anul, gata făcut."
      ctaText="ÎnGrafic, planificatorul din JAC, pune turele până la sfârșitul anului și calculează orele."
    >
      <section aria-labelledby="calculator">
        <h2 id="calculator">Calculator de ture</h2>
        <ShiftCalc />
        <Quote who="Adrian T." />
      </section>
      <section aria-labelledby="tipare">
        <h2 id="tipare">Câte ore lucrezi la fiecare tipar</h2>
        <Table
          caption="Media de ore pentru cele mai folosite programe de ture"
          head={["Program", "Cum arată", "Ore pe săptămână", "Ore în 30 de zile"]}
          rows={[
            ["12/24 – 12/48", "Zi, noapte, două zile libere", "42", "180"],
            ["24/72", "24 de ore lucrate, trei zile libere", "42", "180"],
            ["12/48", "12 ore lucrate, 48 libere", "33,6", "144"],
            ["24/48", "24 de ore lucrate, două zile libere", "56", "240"],
            ["12/24", "12 ore lucrate, 24 libere, fără pauza de 48", "56", "240"],
          ]}
        />
        <p>Codul muncii cere ca o zi de lucru de 12 ore să fie urmată de 24 de ore de repaus. Timpul de muncă este limitat la 48 de ore pe săptămână, inclusiv orele suplimentare. Limita se poate depăși dacă media pe 4 luni rămâne sub 48 de ore. De aceea 12/24 fără pauza de 48 de ore și 24/48 nu pot fi aplicate permanent, potrivit regulii generale.</p>
      </section>
      <section aria-labelledby="norma">
        <h2 id="norma">Cum afli orele suplimentare</h2>
        <p className="art__formula mono">ore lucrate − norma lunii = ore peste normă</p>
        <p>Exemplu: în ianuarie 2027 sunt 18 zile lucrătoare, deci norma este de 144 de ore. Dacă ai lucrat 186 de ore, ai 42 peste normă. Vezi <Link href="/norma-ore-2027/">norma pe fiecare lună din 2027</Link>.</p>
        <p>După Codul muncii, orele suplimentare se compensează cu timp liber plătit în următoarele 90 de zile. Dacă nu se poate, se plătesc cu un spor de cel puțin 75% din salariul de bază.</p>
        <p>Pentru polițiști, programul este de 8 ore pe zi, 5 zile pe săptămână, iar formele de organizare se stabilesc prin ordin al ministrului. Polițiștii și militarii au reguli proprii pentru compensarea și plata orelor.</p>
      </section>
      <section aria-labelledby="app">
        <h2 id="app">Același calcul, pe telefon</h2>
        <p>ÎnGrafic îți pune turele până la sfârșitul anului, îți dă alarmă înainte de tură, arată programul pe ecranul telefonului și scoate raportul lunii în PDF. Merge fără internet, iar turele rămân pe telefon.</p>
        <p><Link className="link-arrow" href="/shiftr/">Vezi planificatorul ÎnGrafic din JAC</Link></p>
      </section>
    </Article>
  );
}
