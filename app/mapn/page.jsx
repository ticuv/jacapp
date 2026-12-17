import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { Stage } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "mapn",
  crumb: "Armată (MApN)",
  published: "2026-12-17",
  title: "Aplicație pentru militari (MApN): statut, uniformă, ture | JAC",
  description: "JAC pentru cadre militare, soldați și gradați profesioniști: 78 de fișe pe înțeles despre uzul de armă, drepturi, concedii, chirie și uniformă, plus Legea 80/1995 și Legea 384/2006.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Cât este compensația pentru chirie la militari?", "Până la 50% din solda lunară, dacă ești numit în prima funcție, mutat în interes de serviciu, detașat sau împuternicit în altă garnizoană, nu primești locuință și nici tu, nici soțul sau soția nu aveți una acolo (art. 20^1 din Legea 80/1995)."],
  ["Pot plăti rata casei din compensația pentru chirie?", "Da, la creditul ipotecar sau imobiliar ori la cumpărarea în rate, pentru o singură locuință în toată cariera. Suma este cel mult cât rata și cel mult cât compensația (art. 20^1 din Legea 80/1995)."],
  ["Poate un cadru militar să aibă firmă?", "Nu poate fi asociat unic și nu poate administra sau conduce direct o firmă, cu excepția numirilor în consilii de administrație prevăzute de lege (art. 30 alin. (2) din Legea 80/1995)."],
  ["Pe câți ani este contractul soldaților și gradaților profesioniști?", "Contractul încheiat după instruire este de 4 ani și se poate reînnoi pe perioade de câte 4 ani. După 15 ani se poate încheia pe perioadă nedeterminată (art. 35 din Legea 384/2006)."],
  ["Cum aleg profilul MApN?", "La prima pornire bifezi „Armată (MApN)”. Dacă ai deja aplicația, îl alegi din Setări."],
];

export default function MapnPage() {
  return (
    <Article
      {...P}
      h1={<>JAC pentru militari. <span className="soft">Statutul tău, pe înțeles.</span></>}
      answer={<>Pentru <b>cadre militare, soldați și gradați profesioniști</b>, JAC are 78 de fișe scurte despre uzul de armă, drepturi, obligații și uniformă, cu articolul lângă fiecare. Pe prima pagină vezi doar legile tale, nu amenzile altor structuri.</>}
      aside={<Stage front="mapn-acasa" back="mapn-arma" backRight priority
        frontAlt="Prima pagină din JAC pentru MApN: Uzul de armă, Drepturi și obligații, În serviciu, apoi legile în text integral."
        backAlt="Fișele despre uzul de armă din JAC, cu articolele din Legea 17/1996." />}
      faq={FAQ}
      sources={[
        ["Legea 80/1995 privind statutul cadrelor militare", `${PORTAL}6151`],
        ["Legea 384/2006 privind statutul soldaților și gradaților profesioniști", `${PORTAL}76140`],
        ["Legea 17/1996 privind regimul armelor de foc și al munițiilor", `${PORTAL}7950`],
        ["Ordinul M.64/2013, regulamentul disciplinei militare", `${PORTAL}225942`],
        ["Ordinul M.205/2026, regulamentul privind uniformele militare", `${PORTAL}315756`],
      ]}
      cta="Statutul tău, mereu la tine."
    >
      <section aria-labelledby="fise">
        <h2 id="fise">Ce fișe ai</h2>
        <Table
          caption="Fișele pentru MApN din JAC"
          head={["Secțiunea", "Ce afli", "Fișe"]}
          rows={[
            ["Uzul de armă", "Când ai voie, cum somezi, când e interzis și ce faci după", "19"],
            ["Drepturi și obligații", "Chirie, concedii, interdicții, disciplină, carieră, contractul de soldat profesionist", "37"],
            ["În serviciu", "Ordinul ilegal, paza, uniforma, abaterile și infracțiunile", "22"],
          ]}
          foot={["Total", "", "78"]}
        />
      </section>
      <section aria-labelledby="legi">
        <h2 id="legi">Legile tale, în text integral</h2>
        <ul className="checks">
          <li><b>Legea 80/1995</b>, statutul cadrelor militare.</li>
          <li><b>Legea 384/2006</b>, soldați și gradați profesioniști.</li>
          <li><b>Ordinul M.64/2013</b>, regulamentul disciplinei militare.</li>
          <li><b>Ordinul M.205/2026</b>, uniformele militare.</li>
        </ul>
        <p>Cauți în ele după cuvânt sau după articol, și fără internet.</p>
      </section>
      <section aria-labelledby="restul">
        <h2 id="restul">Ture și colegi</h2>
        <ul className="checks">
          <li><b>Turele, calculate:</b> norma lunii, orele suplimentare și concediile, cu raport PDF.</li>
          <li><b>Canalul MApN din chat</b>, pentru colegii din toată țara.</li>
        </ul>
        <div className="btns"><Link className="link-arrow" href="/program-ture/">Calculatorul de ture</Link><Link className="link-arrow" href="/chat/">Vezi chatul</Link></div>
      </section>
    </Article>
  );
}
