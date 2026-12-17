import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { Stage } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "penitenciare",
  crumb: "Penitenciare (ANP)",
  published: "2026-12-17",
  title: "Aplicație pentru polițiștii de penitenciare (ANP) | JAC",
  description: "JAC pentru ANP: 78 de fișe pe înțeles despre uzul de armă, drepturi, obligații și serviciu, Legea 145/2019 și Legea 254/2013 în text integral, calculator de ture și chat.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Poate un polițist de penitenciare să aibă și alt loc de muncă?", "Da. Poate lucra în învățământ, cercetare, creație și în sectorul privat, dacă activitatea nu are legătură cu sistemul poliției penitenciare (art. 122 din Legea 145/2019)."],
  ["Cât se decontează din chirie?", "Până la 50% din salariul lunar net, dar nu mai mult decât chiria din contract, dacă nu ai primit locuință de serviciu și nu ai locuință în localitatea unde lucrezi (art. 111 din Legea 145/2019)."],
  ["Se decontează naveta?", "Da, dacă locuiești în altă localitate, până la 70 km dus și 70 km întors. Cu mașina personală se decontează 7,5 litri de carburant la 100 km (art. 105 din Legea 145/2019)."],
  ["Care este programul de lucru?", "Durata normală este de 8 ore pe zi și 40 de ore pe săptămână. Ture mai lungi stabilește directorul, după nevoile operative și cu respectarea timpului de lucru legal (art. 116 din Legea 145/2019)."],
  ["Cum aleg profilul ANP?", "La prima pornire bifezi „Penitenciare (ANP)”. Dacă ai deja aplicația, îl alegi din Setări."],
];

export default function PenitenciarePage() {
  return (
    <Article
      {...P}
      h1={<>JAC pentru penitenciare. <span className="soft">Regulile tale, pe înțeles.</span></>}
      answer={<>Pentru <b>polițiștii de penitenciare</b>, JAC are 78 de fișe scurte despre uzul de armă, drepturi, obligații și serviciu, cu articolul lângă fiecare. Pe prima pagină vezi doar legile tale, nu amenzile altor structuri.</>}
      aside={<Stage front="anp-acasa" back="anp-serviciu" backRight priority
        frontAlt="Prima pagină din JAC pentru ANP: Uzul de armă, Drepturi și obligații, În serviciu, apoi legile în text integral."
        backAlt="Fișele „În serviciu” din JAC pentru polițiștii de penitenciare, cu articolul din regulament." />}
      faq={FAQ}
      sources={[
        ["Legea 145/2019 privind statutul polițiștilor de penitenciare", `${PORTAL}216681`],
        ["Legea 254/2013 privind executarea pedepselor", `${PORTAL}150699`],
        ["Legea 23/2016, uzul de armă în sistemul administrației penitenciare", `${PORTAL}176392`],
        ["HG 157/2016, regulamentul Legii 254/2013", `${PORTAL}269789`],
        ["Ordinul 4.800/C/2018, siguranța locurilor de deținere", `${PORTAL}258974`],
      ]}
      cta="Statutul tău, mereu la tine."
    >
      <section aria-labelledby="fise">
        <h2 id="fise">Ce fișe ai</h2>
        <Table
          caption="Fișele pentru ANP din JAC"
          head={["Secțiunea", "Ce afli", "Fișe"]}
          rows={[
            ["Uzul de armă", "Când ai voie, cum somezi, când e interzis și ce faci după", "16"],
            ["Drepturi și obligații", "Chirie, navetă, concedii, program, disciplină, carieră", "31"],
            ["În serviciu", "Postul de pază, supravegherea, escorta, percheziția", "31"],
          ]}
          foot={["Total", "", "78"]}
        />
      </section>
      <section aria-labelledby="legi">
        <h2 id="legi">Legile tale, în text integral</h2>
        <ul className="checks">
          <li><b>Legea 145/2019</b>, statutul polițiștilor de penitenciare.</li>
          <li><b>Legea 254/2013</b>, executarea pedepselor, și regulamentul ei, HG 157/2016.</li>
          <li><b>Ordinul 4.800/C/2018</b>, siguranța locurilor de deținere.</li>
          <li><b>Legea 23/2016</b>, uzul de armă.</li>
        </ul>
        <p>Cauți în ele după cuvânt sau după articol, și fără internet.</p>
      </section>
      <section aria-labelledby="restul">
        <h2 id="restul">Ture și colegi</h2>
        <ul className="checks">
          <li><b>Turele, calculate:</b> norma lunii, orele suplimentare și concediile, cu raport PDF.</li>
          <li><b>Canalul ANP din chat</b>, pentru colegii din toată țara.</li>
        </ul>
        <div className="btns"><Link className="link-arrow" href="/program-ture/">Calculatorul de ture</Link><Link className="link-arrow" href="/chat/">Vezi chatul</Link></div>
      </section>
    </Article>
  );
}
