import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { Quote } from "@/components/Reviews";
import { pageMeta } from "@/lib/seo";

const POINT = 216.25;
const lei = (v) => `${v.toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;
const CLASSES = [["Clasa I", 2, 3], ["Clasa a II-a", 4, 5], ["Clasa a III-a", 6, 8], ["Clasa a IV-a", 9, 20], ["Clasa a V-a (persoane juridice)", 21, 100]];

const P = {
  slug: "punct-amenda",
  crumb: "Punctul-amendă",
  title: "Punct-amendă 2026: 216,25 lei. Amenzile pe clase | JAC",
  description: "Punctul-amendă este 216,25 lei de la 1 iulie 2026. Tabel cu amenzile rutiere pe clase de sancțiuni, minim, maxim și jumătatea din minim care se plătește în 15 zile.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Cât este punctul-amendă acum?", "216,25 lei, de la 1 iulie 2026. Este 5% din salariul minim brut pe țară, care e de 4.325 de lei."],
  ["Când se schimbă punctul-amendă?", "Când Guvernul schimbă salariul minim brut pe țară, dacă legea nu prevede o valoare fixă. Între 2018 și 2023, de exemplu, a fost înghețat la 145 de lei."],
  ["Cât este amenda de clasa a III-a?", "Între 6 și 8 puncte-amendă, adică între 1.297,50 și 1.730 de lei. Jumătate din minim înseamnă 648,75 lei."],
  ["Punctul-amendă e același lucru cu punctul de penalizare?", "Nu. Punctul-amendă stabilește suma de plată. Punctele de penalizare se adună la permis și pot duce la suspendarea dreptului de a conduce."],
  ["Se poate da avertisment în loc de amendă?", "Da, la faptele de gravitate redusă. Codul rutier exclude însă avertismentul la contravențiile din art. 100 alin. (3), art. 101 alin. (3), art. 102 alin. (3) și (4) și art. 105."],
];

export default function PunctAmendaPage() {
  return (
    <Article
      {...P}
      h1={<>Punctul-amendă: <span className="blue">216,25 lei.</span></>}
      answer={<>Valoarea e în vigoare de la <b>1 iulie 2026</b> și reprezintă 5% din salariul minim brut pe țară, de 4.325 de lei.</>}
      faq={FAQ}
      sources={[
        ["OUG 195/2002 (Codul rutier), art. 95 și 98, forma din 06.11.2026", `${PORTAL}315458`],
        ["HG 146/2026 privind salariul minim brut pe țară", `${PORTAL}308231`],
        ["OG 2/2001 privind regimul juridic al contravențiilor, art. 7 și 28", `${PORTAL}307794`],
      ]}
      cta="Amenda, calculată pe fișă."
    >
      <section aria-labelledby="clase">
        <h2 id="clase">Amenzile rutiere pe clase de sancțiuni</h2>
        <Table
          caption="Amenzile la punctul-amendă de 216,25 lei"
          head={["Clasa", "Puncte-amendă", "Minim", "Maxim", "Jumătate din minim"]}
          rows={CLASSES.map(([c, a, b]) => [c, a === 2 ? "2 sau 3" : a === 4 ? "4 sau 5" : `${a}–${b}`, lei(a * POINT), lei(b * POINT), lei((a * POINT) / 2)])}
        />
        <p>Amenda se află înmulțind numărul de puncte-amendă cu 216,25 lei. Suma redusă se calculează din minimul clasei, nu din amenda aplicată. Vezi <Link href="/plata-amenda-15-zile/">cum se plătește jumătate din minim în 15 zile</Link>.</p>
      </section>
      <section aria-labelledby="jac">
        <h2 id="jac">În JAC, calculul e făcut pe fiecare faptă</h2>
        <p>Cauți fapta și vezi pe aceeași fișă clasa, punctele-amendă, suma în lei, punctele de penalizare și măsurile complementare. Când se schimbă punctul-amendă, se recalculează toate amenzile rutiere.</p>
        <Quote who="AlinCruZ" />
        <p><Link className="link-arrow" href="/legislatie-rutiera/">Cele 10 module de regim rutier</Link></p>
      </section>
    </Article>
  );
}
