import Link from "next/link";
import Article, { PORTAL, Table } from "@/components/Article";
import { pageMeta } from "@/lib/seo";
import { holidays, isWeekend, yearNorm } from "@/lib/norma";

const Y = 2027;
const M = yearNorm(Y);
const sum = (k) => M.reduce((s, m) => s + m[k], 0);
const num = (n) => n.toLocaleString("ro-RO");
const P = {
  slug: "norma-ore-2027",
  crumb: "Norma de ore 2027",
  title: `Norma de ore 2027: zile și ore lucrătoare pe luni | JAC`,
  description: `Câte zile și ore lucrătoare are fiecare lună din 2027: ${sum("days")} de zile și ${num(sum("hours"))} ore în total, cu sărbătorile legale scăzute. Tabel și calendarul zilelor libere.`,
};
export const metadata = pageMeta(P);

const date = new Intl.DateTimeFormat("ro-RO", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const list = holidays(Y);
const inWeek = list.filter(([t]) => !isWeekend(t)).length;
const low = M.reduce((a, b) => (b.hours < a.hours ? b : a));
const top = M.reduce((a, b) => (b.hours > a.hours ? b : a));

const FAQ = [
  ["Câte ore lucrătoare are anul 2027?", `${num(sum("hours"))} ore, adică ${sum("days")} de zile lucrătoare a câte 8 ore.`],
  ["Câte zile lucrătoare are ianuarie 2027?", `${M[0].days} zile, deci o normă de ${M[0].hours} de ore. Din cele ${M[0].weekdays} de zile de luni până vineri se scad 1, 6 și 7 ianuarie.`],
  ["Ce lună din 2027 are cea mai mare normă?", `${top.month}, cu ${top.days} de zile lucrătoare și ${top.hours} de ore. Cea mai mică normă o are ${low.month.toLowerCase()}: ${low.hours} de ore.`],
  ["Câte sărbători legale cad în timpul săptămânii în 2027?", `${inWeek} din ${list.length}. Cele care cad sâmbăta sau duminica nu scad norma și nu se mută automat pe luni.`],
  ["Când e Paștele ortodox în 2027?", "Pe 2 mai 2027. Vinerea Mare este pe 30 aprilie, iar Rusaliile sunt pe 20 și 21 iunie."],
];

export default function NormaPage() {
  return (
    <Article
      {...P}
      h1={<>Norma de ore 2027, <span className="soft">lună de lună.</span></>}
      answer={<>Anul 2027 are <b>{sum("days")} de zile lucrătoare și {num(sum("hours"))} ore</b>, la un program de 8 ore pe zi, cu sărbătorile legale scăzute.</>}
      faq={FAQ}
      sources={[["Codul muncii (Legea 53/2003), art. 112 și 139, forma din 27.04.2026", `${PORTAL}309240`]]}
      cta="Norma, calculată automat."
      ctaText="ÎnGrafic, planificatorul din JAC, știe norma fiecărei luni și îți arată cât ai lucrat peste ea."
    >
      <section aria-labelledby="tabel">
        <h2 id="tabel">Zile și ore lucrătoare în 2027</h2>
        <Table
          caption="Norma de lucru pe lunile anului 2027"
          head={["Luna", "Zile L–V", "Sărbători L–V", "Zile lucrătoare", "Ore"]}
          rows={M.map((m) => [m.month, m.weekdays, m.off, m.days, m.hours])}
          foot={["Total", sum("weekdays"), sum("off"), sum("days"), num(sum("hours"))]}
        />
        <p>Formula: zilele de luni până vineri, minus sărbătorile legale care cad în aceste zile, înmulțite cu 8 ore.</p>
      </section>
      <section aria-labelledby="sarbatori">
        <h2 id="sarbatori">Sărbătorile legale din 2027</h2>
        <Table
          caption="Zilele libere legale din 2027"
          head={["Sărbătoarea", "Data", "Scade norma"]}
          rows={list.map(([t, n]) => [n, date.format(t), isWeekend(t) ? "Nu, e weekend" : "Da, 8 ore"])}
        />
        <p>Datele mobile sunt după calendarul ortodox. Angajații de alt cult creștin au liber de Vinerea Mare, Paști și Rusalii la data la care le sărbătorește cultul lor. Zilele punte stabilite separat de Guvern nu sunt incluse.</p>
      </section>
      <section aria-labelledby="ture">
        <h2 id="ture">Lucrezi în ture?</h2>
        <p>Norma e aceeași, dar orele lucrate depind de tipar. Pune-ți turele în calculator și vezi câte ore ai peste normă în fiecare lună.</p>
        <p><Link className="link-arrow" href="/program-ture/">Calculator pentru 12/24, 12/48 și 24/72</Link></p>
      </section>
    </Article>
  );
}
