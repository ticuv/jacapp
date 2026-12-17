import Link from "next/link";
import SiteHeader, { GUIDES } from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import PageEffects from "./PageEffects";
import { CtaBand, MainCta } from "./ui";
import { articleLd, CHECKED } from "@/lib/seo";

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const PORTAL = "https://legislatie.just.ro/Public/DetaliiDocument/";

/* A page that answers one question: the short answer first, then the detail, the questions and the legal sources.
   `faq` is [[question, plain-text answer]]: the same text is shown and described in the structured data.
   A page that lays its questions out itself passes them as `ld` instead. */
export default function Article({ slug, crumb, title, h1, description, answer, aside, children, faq, ld, sources, cta, ctaText, published }) {
  return (
    <>
      <SiteHeader current={slug} />
      <main id="continut">
        <JsonLd data={articleLd({ slug, crumb, title, description, faq: ld || faq, published })} />
        <section className="phero">
          <div className={aside ? "wrap split" : "wrap"}>
            <div className="copy">
              <ol className="crumbs" aria-label="Unde ești"><li><Link href="/">Acasă</Link></li><li aria-current="page">{crumb}</li></ol>
              <h1 className="h1">{h1}</h1>
              <p className="lead art__answer">{answer}</p>
              <div className="btns"><MainCta /></div>
            </div>
            {aside}
          </div>
        </section>
        <article className="art wrap">
          {children}
          {faq ? (
            <section aria-labelledby="intrebari">
              <h2 id="intrebari">Întrebări frecvente</h2>
              {faq.map(([q, a]) => <div className="art__q" key={q}><h3>{q}</h3><p>{a}</p></div>)}
            </section>
          ) : null}
          {sources ? (
            <section aria-labelledby="surse">
              <h2 id="surse">Surse</h2>
              <ul className="checks">{sources.map(([t, href]) => <li key={t}>{href ? <a href={href} rel="noopener">{t}</a> : t}</li>)}</ul>
              <p className="fine">Texte verificate la <time dateTime={CHECKED.iso}>{CHECKED.text}</time>, în forma consolidată de pe Portalul Legislativ. Pagina are rol de orientare și nu înlocuiește forma oficială din Monitorul Oficial.</p>
            </section>
          ) : null}
          <nav className="art__more" aria-label="Alte pagini utile">
            <h2>Citește și</h2>
            <ul>{[...GUIDES, { key: "mutari-mai", href: "/mutari-mai/", label: "Cum te muți în MAI" }].filter((g) => g.key !== slug).map((g) => <li key={g.key}><Link className="link-arrow" href={g.href}>{g.label}</Link></li>)}</ul>
          </nav>
        </article>
        <CtaBand title={cta} text={ctaText} />
      </main>
      <SiteFooter />
      <PageEffects page={slug} />
    </>
  );
}

/* A table that scrolls inside itself on a narrow phone */
export function Table({ caption, head, rows, foot }) {
  return (
    <div className="art__table" tabIndex="0" role="region" aria-label={caption}>
      <table className="plan">
        <caption>{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>)}</tr>)}</tbody>
        {foot ? <tfoot><tr>{foot.map((c, i) => i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>)}</tr></tfoot> : null}
      </table>
    </div>
  );
}
