import Link from "next/link";
import Article, { PORTAL } from "@/components/Article";
import { ANSWERS } from "@/lib/answers.mjs";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "intrebari",
  crumb: "Întrebări și răspunsuri",
  title: "Întrebări MAI: legislație, amenzi, ture și mutări | JAC",
  description: "Răspunsuri scurte, cu temeiul legal: procesul-verbal, permisul suspendat, alcoolul la volan, legitimarea, orele de liniște, reținerea, programul de ture și mutările în MAI.",
};
export const metadata = pageMeta(P);

export default function IntrebariPage() {
  return (
    <Article
      {...P}
      h1={<>Întrebi. <span className="soft">Ai răspunsul și articolul de lege.</span></>}
      answer={<>Răspunsuri scurte despre <b>legislație, ture și mutări în MAI</b>, fiecare cu temeiul legal dedesubt.</>}
      ld={ANSWERS.flatMap((g) => g.items)}
      sources={[
        ["OG 2/2001 privind regimul juridic al contravențiilor", `${PORTAL}307794`],
        ["OUG 195/2002 (Codul rutier)", `${PORTAL}315458`],
        ["Codul penal", `${PORTAL}314314`],
        ["Codul de procedură penală", `${PORTAL}310738`],
        ["Legea 61/1991, ordinea și liniștea publică", `${PORTAL}310735`],
        ["Legea 218/2002 privind Poliția Română", `${PORTAL}35841`],
        ["Legea 349/2002, fumatul în spații publice", `${PORTAL}289674`],
        ["Legea 360/2002 privind Statutul polițistului", `${PORTAL}36819`],
        ["OMAI 140/2016, Anexa nr. 7", `${PORTAL}315585`],
        ["OMAI 177/2016, Anexa", `${PORTAL}183969`],
      ]}
      cta="Restul răspunsurilor sunt în JAC."
      ctaText="Cauți fapta sau articolul și vezi încadrarea, amenda și textul legii, fără semnal."
    >
      <nav className="art__jump" aria-label="Subiecte">
        <ul>{ANSWERS.map((g) => <li key={g.id}><a href={`#${g.id}`}>{g.title}</a></li>)}</ul>
      </nav>
      {ANSWERS.map((g) => (
        <section key={g.id} aria-labelledby={g.id}>
          <h2 id={g.id}>{g.title}</h2>
          {g.items.map(([q, a, law]) => (
            <div className="art__q" key={q}><h3>{q}</h3><p>{a}</p>{law ? <p className="art__law">{law}</p> : null}</div>
          ))}
          <ul className="art__links">{g.more.map(([href, label]) => <li key={href}><Link className="link-arrow" href={href}>{label}</Link></li>)}</ul>
        </section>
      ))}
    </Article>
  );
}
