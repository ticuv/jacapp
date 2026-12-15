import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { Stage } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "mutari-mai",
  crumb: "Mutări MAI",
  title: "Mutări MAI: cum te muți la cerere sau la schimb | JAC",
  description: "Cum se face mutarea în MAI pentru polițiști, jandarmi și pompieri: raportul, acordul unităților, cele 20 de zile, datele din an și mutarea la schimb. Plus anunțuri de mutare în aplicația JAC.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Pot să mă mut dacă nu există post vacant?", "Da, la schimb. Doi polițiști sau două cadre militare se pot muta în același timp, unul pe postul celuilalt, dacă amândoi sunt de acord și fiecare îndeplinește condițiile din fișa postului."],
  ["Cui adresez raportul de mutare?", "Pentru altă unitate din MAI, șefului unității în care vrei să ajungi. Raportul se înregistrează la secretariatul acelei unități. Pentru o mutare în aceeași unitate, raportul se adresează șefului tău de unitate."],
  ["Cât durează o mutare în MAI?", "După ce unitatea ta primește raportul cu solicitarea de acord, are cel mult 20 de zile lucrătoare să facă demersurile sau să comunice motivele refuzului. Mutarea în altă unitate se realizează trimestrial, pe 1 ianuarie, 1 aprilie, 1 iulie sau 1 octombrie, cu excepțiile prevăzute în ordine."],
  ["Când pot cere prima mutare?", "Pentru polițiști, raportul de serviciu se poate modifica prin mutare după definitivarea în profesie, cu excepția situațiilor în care unitatea s-a reorganizat."],
  ["De câte ori pe an se poate muta un jandarm sau un pompier militar?", "O singură dată pe an, cu excepțiile din art. 43^1 alin. (3) din Anexa la OMAI 177/2016, de exemplu la reorganizarea unității. Regula „o dată pe an” nu apare în ordinul pentru polițiști."],
  ["Mi se poate refuza mutarea fără motiv?", "Nu. Refuzul se motivează și ți se comunică, atât la mutarea în aceeași unitate, cât și atunci când unitatea ta nu își dă acordul pentru plecarea în alta."],
  ["Care e diferența dintre mutare și transfer?", "Mutarea se face între structuri ale MAI. Transferul polițistului se face către alte instituții de apărare, ordine publică și securitate națională, cu aprobarea ministrului afacerilor interne."],
  ["Un jandarm se poate transfera la Poliție?", "Cadrele militare pot fi transferate în unități de poliție numai după ce susțin concursul organizat în condițiile OMAI 140/2016, potrivit art. 12 alin. (6) din Anexa nr. 7."],
  ["Cum găsesc un coleg la schimb?", "În aplicația JAC, la Chat, secțiunea Mutări. Pui un anunț cu locul în care ești și până la trei județe în care vrei să ajungi. Dacă un coleg vrea exact invers, anunțul lui apare primul, cu eticheta „Potrivire perfectă”."],
  ["Îmi apare numele în anunțul de mutare?", "Nu. Colegii văd „Coleg din Cluj”, categoria ta, locul în care ești și unde vrei să ajungi. Vă vedeți numele abia după ce unul dintre voi acceptă cererea celuilalt."],
];

export default function MutariPage() {
  return (
    <Article
      {...P}
      h1={<>Mutări MAI, <span className="soft">la cerere sau la schimb.</span></>}
      answer={<>Te poți muta la cerere pe un post vacant, cu acordul ambelor unități. Dacă nu există post vacant, <b>te poți muta la schimb cu un coleg</b> care vrea locul tău. În JAC îl găsești și vorbiți direct.</>}
      aside={<Stage front="mutari-anonim" back="mutari-anunt" backRight priority
        frontAlt="Secțiunea Mutări din chatul JAC: anunțuri anonime, de tipul „Coleg din Cluj”, cu locul în care sunt, județele în care vor să ajungă și eticheta Potrivire perfectă."
        backAlt="Un anunț de mutare în JAC: Iași, Poliție, cu destinațiile Cluj și Brașov." />}
      faq={FAQ}
      sources={[
        ["Legea 360/2002 privind Statutul polițistului, art. 27^1 și 27^18–27^20", `${PORTAL}36819`],
        ["OMAI 140/2016, Anexa nr. 7, art. 12 și 14–18^2 (polițiști), forma din 24.11.2026", `${PORTAL}315585`],
        ["OMAI 177/2016, Anexa, art. 16 și 39–43^2 (cadre militare), forma din 24.11.2026", `${PORTAL}183969`],
      ]}
      cta="Găsește-ți omul la schimb."
      ctaText="Anunțul îl pui în câteva atingeri, din JAC, pe Android sau pe iPhone."
    >
      <section aria-labelledby="schimb">
        <h2 id="schimb">Mutarea la schimb, când nu sunt posturi libere</h2>
        <p>Regula generală cere un post vacant. Ordinele MAI prevăd însă și <b>mutarea concomitentă</b>: tu treci pe postul colegului, iar el pe al tău. E ceea ce toată lumea numește „om la schimb”.</p>
        <p>Sunt două condiții: acordul amândurora și îndeplinirea cerințelor din fișa fiecărui post. Pentru polițiști, temeiul este art. 14 alin. (2) din Anexa nr. 7 la OMAI 140/2016. Pentru cadrele militare din Jandarmerie și ISU este art. 39 alin. (2) din Anexa la OMAI 177/2016.</p>
        <p>Partea grea este să găsești colegul potrivit. Pentru asta am făcut secțiunea Mutări.</p>
      </section>

      <section aria-labelledby="jac">
        <h2 id="jac">Cum găsești un coleg la schimb în JAC</h2>
        <ol className="art__steps">
          <li><b>Pui anunțul.</b> Alegi județul și arma în care ești, apoi până la trei județe în care vrei să ajungi. Poți alege „orice armă”. Numele tău nu apare: ceilalți văd doar „Coleg din Cluj”.</li>
          <li><b>Vezi întâi ce ți se potrivește.</b> Cine e unde vrei tu și vrea unde ești tu apare primul, cu eticheta „Potrivire perfectă”. Poți căuta și după județ sau armă.</li>
          <li><b>Apeși „Sunt interesat”.</b> Colegul vede unde ești, nu și cum te cheamă. Poți adăuga un mesaj.</li>
          <li><b>Vorbiți în privat.</b> Dacă acceptă, vă vedeți numele și se deschide o conversație doar între voi doi. Numărul de telefon nu apare în anunț; îl dai doar dacă vrei.</li>
        </ol>
        <p>Anunțul rămâne activ 60 de zile și îl poți modifica oricând. Secțiunea e deschisă colegilor din Poliție, Poliția Rutieră, Poliția de Frontieră, Jandarmerie, ISU și din alte structuri. Pe lângă Mutări ai și <Link href="/chat/">chatul cu colegii</Link>, pe armă și pe județ.</p>
      </section>

      <section aria-labelledby="pasi">
        <h2 id="pasi">Mutarea la cerere în altă unitate, pas cu pas</h2>
        <ol className="art__steps">
          <li><b>Scrii raportul</b> către șeful unității în care vrei să ajungi (unitatea cesionară). Se înregistrează la secretariatul ei.</li>
          <li><b>Se cere acordul de principiu</b> al șefului unității tale (unitatea cedentă).</li>
          <li><b>Poți fi chemat la un interviu</b> de cunoaștere. Unitatea poate cere și probe legate de post, inclusiv eliminatorii.</li>
          <li><b>Raportul ajunge la unitatea ta</b>, cu solicitarea acordului.</li>
          <li><b>Unitatea ta are cel mult 20 de zile lucrătoare</b> să facă demersurile pentru actul de mutare sau să comunice motivele refuzului.</li>
        </ol>
        <p>În raport e util să scrii postul sau structura vizată, funcția și vechimea ta, motivul cererii și, la schimb, numele colegului și faptul că și el depune raport. Unitățile își pot publica pe site posturile vacante care se ocupă prin mutare, deci merită verificat acolo înainte.</p>
      </section>

      <section aria-labelledby="comparatie">
        <h2 id="comparatie">Polițiști și cadre militare: ce diferă</h2>
        <Table
          caption="Mutarea la cerere în altă unitate din MAI"
          head={["", "Polițiști", "Cadre militare (Jandarmerie, ISU)"]}
          rows={[
            ["Ordinul", "OMAI 140/2016, Anexa nr. 7", "OMAI 177/2016, Anexa"],
            ["La schimb", "Da, art. 14 alin. (2)", "Da, art. 39 alin. (2)"],
            ["Termenul unității tale", "20 de zile lucrătoare", "20 de zile lucrătoare"],
            ["Când se realizează", "Trimestrial, pe 1 a primei luni", "Trimestrial, pe 1 a primei luni"],
            ["De câte ori pe an", "Fără limită scrisă în ordin", "O singură dată, cu excepții"],
          ]}
        />
        <p>Datele trimestriale sunt 1 ianuarie, 1 aprilie, 1 iulie și 1 octombrie. Mutări se pot face și în afara lor, de exemplu înaintea încadrării absolvenților, pentru asigurarea posturilor vacante necesare.</p>
      </section>
    </Article>
  );
}
