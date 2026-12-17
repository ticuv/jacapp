import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "concurs-contraventii",
  crumb: "Concursul de contravenții",
  title: "Concursul de contravenții: cum se cumulează amenzile | JAC",
  description: "Mai multe contravenții în același proces-verbal: amenzile se adună, dar totalul nu poate depăși dublul maximului pentru fapta cea mai gravă. Regula, exemple și temeiul legal.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Care e amenda maximă la concurs de contravenții?", "Dublul maximului amenzii prevăzut pentru contravenția cea mai gravă, când faptele sunt constatate prin același proces-verbal."],
  ["Plafonul se aplică dacă sunt procese-verbale diferite?", "Nu. Limita din art. 10 alin. (2) din OG 2/2001 privește contravențiile constatate prin același proces-verbal."],
  ["Ce se întâmplă dacă fapta e comisă de mai multe persoane?", "Sancțiunea se aplică fiecărei persoane separat."],
  ["Se pot aplica mai multe sancțiuni pentru aceeași contravenție?", "Se poate aplica o singură sancțiune principală și una sau mai multe sancțiuni complementare."],
  ["Există o aplicație care calculează concursul de contravenții?", "Da. În JAC adaugi faptele în același proces-verbal, iar aplicația calculează totalul, plafonul, suma redusă și punctele de penalizare."],
];

export default function ConcursPage() {
  return (
    <Article
      {...P}
      h1={<>Concursul de contravenții, <span className="soft">pe înțeles.</span></>}
      answer={<>Se sancționează fiecare faptă, iar amenzile din același proces-verbal se adună. <b>Totalul nu poate depăși dublul maximului</b> prevăzut pentru contravenția cea mai gravă.</>}
      faq={FAQ}
      sources={[
        ["OG 2/2001 privind regimul juridic al contravențiilor, art. 5 alin. (7) și art. 10", `${PORTAL}307794`],
        ["OUG 195/2002 (Codul rutier), art. 98", `${PORTAL}315458`],
      ]}
      cta="Adaugi faptele. JAC calculează totalul."
    >
      <section aria-labelledby="regula">
        <h2 id="regula">Cum se calculează</h2>
        <ol className="art__steps">
          <li><b>Stabilești amenda pentru fiecare faptă</b>, în limitele ei legale.</li>
          <li><b>Aduni amenzile.</b></li>
          <li><b>Iei cel mai mare maxim legal</b> dintre fapte și îl înmulțești cu doi. Acesta e plafonul.</li>
          <li><b>Aplici totalul sau plafonul</b>, adică suma mai mică.</li>
        </ol>
      </section>
      <section aria-labelledby="exemple">
        <h2 id="exemple">Două exemple</h2>
        <Table
          caption="Suma finală, fără plafon atins și cu plafon atins"
          head={["", "Două fapte", "Trei fapte"]}
          rows={[
            ["Amenzile aplicate", "1.297,50 lei și 432,50 lei", "2.000, 1.800 și 1.500 de lei"],
            ["Suma lor", "1.730 de lei", "5.300 de lei"],
            ["Cel mai mare maxim legal", "1.730 de lei", "2.000 de lei"],
            ["Plafonul", "3.460 de lei", "4.000 de lei"],
            ["Amenda totală", "1.730 de lei", "4.000 de lei"],
          ]}
        />
        <p>Primul exemplu folosește minimul pentru clasa a III-a și pentru clasa I din Codul rutier, la <Link href="/punct-amenda/">punctul-amendă de 216,25 lei</Link>. Al doilea are valori alese pentru exemplu.</p>
      </section>
      <section aria-labelledby="jac">
        <h2 id="jac">Calculul, direct în aplicație</h2>
        <p>În JAC adaugi faptele în același proces-verbal și primești totalul, jumătatea din minim pentru <Link href="/plata-amenda-15-zile/">plata în 15 zile</Link>, punctele de penalizare și data la care se termină suspendarea permisului.</p>
      </section>
    </Article>
  );
}
