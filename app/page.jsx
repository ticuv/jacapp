import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Laurels from "@/components/Laurels";
import PageEffects from "@/components/PageEffects";
import Link from "next/link";
import Reviews, { RatingLine } from "@/components/Reviews";
import { JsonLd } from "@/components/Article";
import { Phone, MainCta, PlayBanner, Stage } from "@/components/ui";
import { homeLd } from "@/lib/seo";

const DESC = "Aplicația pentru polițiști, jandarmi, pompieri, penitenciare și militari: legislație offline cu peste 4.600 de fișe, amenzi calculate, planificator de ture, chat și mutări MAI. Pe Android și iPhone.";

export const metadata = {
  title: "JAC: legislație, ture și mutări MAI, într-o singură aplicație",
  description: DESC,
  alternates: { canonical: "https://aplicatiajac.ro/" },
  openGraph: {
    title: "JAC – Legislație și Ture",
    description: "Unicul instrument legislativ care le are pe toate. 36 de module, peste 4.600 de fișe, 100% offline.",
    url: "https://aplicatiajac.ro/",
    siteName: "JAC",
    locale: "ro_RO",
    type: "website",
    images: [{ url: "https://aplicatiajac.ro/assets/img/og-jac-2026-11.jpg", width: 1200, height: 630, alt: "JAC, singurul instrument legislativ care le are pe toate: ecranele Acasă, ÎnGrafic și ghidul vizual Drone." }],
  },
  twitter: { card: "summary_large_image" },
};

const LD = homeLd(DESC, [
  "Codul penal, Codul rutier și legi speciale, offline", "65 de acte normative în text integral", "Amenda și punctele calculate pe fiecare faptă",
  "Ghiduri vizuale cu fotografii", "Planificator de ture cu normă și ore suplimentare", "Chat între colegi, pe armă și pe județ", "Anunțuri de mutare în MAI, cu potriviri",
]);

/* The hero deck: six real screens. One stands at the centre for a second, then they all slide one place right to
   left (the one on the right comes to the centre, the centre one goes left), the way the old home page did it. */
const DECK = ["app-acasa", "app-rutier-module", "app-penal-module", "app-shiftr-a", "app-ghid-capitole", "app-ghid-drone", "app-text-integral"];
const DECK_ALT = "Ecranul Acasă din JAC: salutul „Bună seara, ticuv” cu avatarul încadrat de lauri aurii, cardul Programul tău („Liber azi. De Zi mâine.”, tura de joi 06:00–18:00 și 164h lucrate), căutarea în baza locală de 3.542 de articole offline și plăcile Cod penal, Legi speciale, Regim rutier și Text integral";
const deckPos = (i, n) => (i === 0 ? "center" : i === 1 ? "right" : i === n - 1 ? "left" : i === n - 2 ? "out" : "back");

export default function HomePage() {
  return (
    <>
      <SiteHeader current="home" />
      <main id="continut">
        <JsonLd data={LD} />

        <section className="hero" aria-labelledby="hero-title" data-hero="">
          <div className="hero__top"><RatingLine /><PlayBanner /></div>
          <div className="hero__head">
            <h1 id="hero-title" className="hero__title">
              <span className="ln dim">Toată legea.</span>{" "}
              <span className="ln dim">În buzunarul tău.</span>
            </h1>
            <div className="hero__lit" aria-hidden="true">
              <span className="ln"><span><span data-t="Toată legea."></span></span></span>
              <span className="ln"><span><span data-t="În buzunarul tău."></span></span></span>
            </div>
          </div>
          <div className="hero__stage">
            <div className="hero__phone">
              <span className="hero__halo-wrap" aria-hidden="true"><span className="hero__halo"></span></span>
              <div className="hero__deck" data-deck="">
                {DECK.map((name, i) => (
                  <figure key={name} className="phone" data-ui="" data-pos={deckPos(i, DECK.length)} aria-hidden={i === 0 ? undefined : "true"}>
                    <img
                      src={`/assets/img/screens/${name}-800.webp`}
                      srcSet={`/assets/img/screens/${name}-480.webp 480w, /assets/img/screens/${name}-800.webp 800w, /assets/img/screens/${name}-1175.webp 1175w`}
                      sizes="(min-width: 1024px) 37svh, 62vw"
                      width="1175"
                      height="2560"
                      alt={i === 0 ? DECK_ALT : ""}
                      {...(i === 0 ? { fetchPriority: "high" } : { loading: i < 2 || i === DECK.length - 1 ? "eager" : "lazy", decoding: "async" })}
                    />
                  </figure>
                ))}
              </div>
              <span className="hero__screen-off" aria-hidden="true"></span>
              <span className="hero__blackout" aria-hidden="true"></span>
            </div>
          </div>
          <div className="hero__foot wrap">
            <p className="hero__line">Cod penal, rutier, legi speciale, ghiduri și ture, offline. Plus chat și mutări între colegi.</p>
            <MainCta className="btn" />
          </div>
        </section>

        <section className="chap" id="capitole" aria-label="Ce conține aplicația" data-chapters="">
          <div className="chap__inner">
            <div className="chap__list">
              <article className="chap__item is-on" aria-labelledby="ch-rutier">
                <h2 id="ch-rutier" className="chap__num"><span className="sr-only">Regim rutier: </span><span className="chap__mask"><span className="mono">216,25 lei</span></span></h2>
                <p className="chap__text">Punctul-amendă de la 1 iulie 2026. Pe fiecare fișă din cele 10 module rutiere, încadrarea, clasa, punctele și amenda sunt deja calculate.</p>
                <p className="chap__meta mono">Clasa a III-a · 6–8 puncte · 1.297,50–1.730,00 lei</p>
                <Phone name="app-rutier-module" className="chap__phone-m" sizes="70vw" alt="Lista Regim rutier din JAC: sus, valoarea punctului-amendă de 216,25 lei, valabilă de la 1 iulie 2026; dedesubt 10 module și 1.011 fapte și proceduri, de la Codul rutier (541 de fapte) și Proceduri rutiere la Legea 38/2003, OUG 49/2019, Legea 226/2023, HG 1317/2023, OG 43/1997 și OG 37/2007." />
              </article>
              <article className="chap__item" aria-labelledby="ch-fise">
                <h2 id="ch-fise" className="chap__num"><span className="sr-only">Fișe offline: </span><span className="chap__mask"><span className="mono">4.651</span></span></h2>
                <p className="chap__text">De fișe în telefon, fără semnal: Codul penal, CPP, rutierul și 19 legi speciale. Scrii fapta și primești încadrarea exactă.</p>
                <p className="chap__meta mono">36 de module · 65 de acte integrale</p>
                <Phone name="app-legi-speciale" className="chap__phone-m" sizes="70vw" alt="Lista Legi speciale din JAC: 19 pachete legislative și 1.161 de fapte, de la Legea 61/1991 (ordine și liniște publică) la Domeniul silvic (170 de fapte)." />
              </article>
              <article className="chap__item" aria-labelledby="ch-shiftr" data-shiftr2="" data-norm="160">
                <h2 id="ch-shiftr" className="chap__num"><span className="sr-only">ÎnGrafic, soldul de ore suplimentare: </span><span className="chap__mask"><span className="mono" data-o="bal" aria-live="polite">+12h</span></span></h2>
                <p className="chap__text">Notezi turele, ÎnGrafic calculează norma, orele peste normă și soldul după recuperări. Datele rămân pe telefon.</p>
                <div className="calc2" role="group" aria-label="Exemplu de calcul ÎnGrafic, noiembrie 2026">
                  <div className="calc2__row"><span>Normă</span><b className="mono">160h</b></div>
                  <div className="calc2__row"><span>Lucrate</span><b className="mono" data-o="lucrate">172h</b></div>
                  <label className="calc2__row calc2__check"><span>O noapte în plus, pe 23</span><span className="calc2__toggle"><input type="checkbox" data-extra="12" /><b className="mono">+12h</b></span></label>
                  <label className="calc2__row calc2__check"><span>Tura din 17 devine recuperare de 8h</span><span className="calc2__toggle"><input type="checkbox" data-rec="8" /><b className="mono">−8h</b></span></label>
                </div>
                <figure className="phone chap__phone-m shiftr-stack" data-ui=""><img className="shiftr-st is-on" data-st="a" src="/assets/img/screens/app-shiftr-a-800.webp" srcSet="/assets/img/screens/app-shiftr-a-800.webp 800w, /assets/img/screens/app-shiftr-a-1175.webp 1175w" sizes="70vw" width="1175" height="2560" alt="ÎnGrafic, noiembrie 2026: 172h lucrate din 160h normă, sold ore suplimentare +12h, acumulate +12h." loading="lazy" decoding="async" /><img className="shiftr-st" data-st="b" src="/assets/img/screens/app-shiftr-b-800.webp" srcSet="/assets/img/screens/app-shiftr-b-800.webp 800w, /assets/img/screens/app-shiftr-b-1175.webp 1175w" sizes="70vw" width="1175" height="2560" alt="ÎnGrafic, noiembrie 2026, cu tura de zi din 17 noiembrie trecută ca recuperare de 8h: 168h din 160h, sold 0h, acumulate +8h și 1 recuperare în lună −8h." loading="lazy" decoding="async" /><img className="shiftr-st" data-st="c" src="/assets/img/screens/app-shiftr-c-800.webp" srcSet="/assets/img/screens/app-shiftr-c-800.webp 800w, /assets/img/screens/app-shiftr-c-1175.webp 1175w" sizes="70vw" width="1175" height="2560" alt="ÎnGrafic, noiembrie 2026, cu o noapte în plus pe 23 noiembrie: 184h din 160h, sold +24h." loading="lazy" decoding="async" /><img className="shiftr-st" data-st="d" src="/assets/img/screens/app-shiftr-d-800.webp" srcSet="/assets/img/screens/app-shiftr-d-800.webp 800w, /assets/img/screens/app-shiftr-d-1175.webp 1175w" sizes="70vw" width="1175" height="2560" alt="ÎnGrafic, noiembrie 2026, cu o noapte în plus și o recuperare de 8h: 180h din 160h, sold +12h, acumulate +20h și 1 recuperare în lună −8h." loading="lazy" decoding="async" /></figure>
              </article>
              <article className="chap__item" aria-labelledby="ch-ghid">
                <h2 id="ch-ghid" className="chap__num"><span className="sr-only">Ghidul operativ: </span><span className="chap__mask"><span className="mono">15 capitole</span></span></h2>
                <p className="chap__text">Ghidul operativ, offline: spețe pe fiecare capitol, cu documentele care se întocmesc, și catalogul de procese-verbale model.</p>
                <p className="chap__meta mono">De la contravenție la mandatul de aducere</p>
                <Phone name="app-ghid-capitole" className="chap__phone-m" sizes="70vw" alt="Ghidul operativ din JAC, actualizat 2026: catalogul de tipizate completate și necompletate, apoi capitolele Regimul contravenției, Infracțiunea, Legea 61/1991, Legea 60/1991, Legea 4/2008, Legea 54/2012, pescuit și vânătoare și regimul silvic." />
              </article>
            </div>
            <div className="chap__car" aria-hidden="true">
              <span className="hero__halo chap__car-halo"></span>
              <figure className="phone" data-ui="" data-i="0"><img src="/assets/img/screens/app-rutier-module-800.webp" srcSet="/assets/img/screens/app-rutier-module-480.webp 480w, /assets/img/screens/app-rutier-module-800.webp 800w" sizes="62vw" width="1175" height="2560" alt="" loading="lazy" decoding="async" /></figure>
              <figure className="phone" data-ui="" data-i="1"><img src="/assets/img/screens/app-legi-speciale-800.webp" srcSet="/assets/img/screens/app-legi-speciale-480.webp 480w, /assets/img/screens/app-legi-speciale-800.webp 800w" sizes="62vw" width="1175" height="2560" alt="" loading="lazy" decoding="async" /></figure>
              <figure className="phone shiftr-stack" data-ui="" data-i="2"><img className="shiftr-st is-on" data-st="a" src="/assets/img/screens/app-shiftr-a-800.webp" srcSet="/assets/img/screens/app-shiftr-a-480.webp 480w, /assets/img/screens/app-shiftr-a-800.webp 800w" sizes="62vw" width="1175" height="2560" alt="" loading="lazy" decoding="async" /><img className="shiftr-st" data-st="b" src="/assets/img/screens/app-shiftr-b-800.webp" srcSet="/assets/img/screens/app-shiftr-b-480.webp 480w, /assets/img/screens/app-shiftr-b-800.webp 800w" sizes="62vw" width="1175" height="2560" alt="" loading="lazy" decoding="async" /><img className="shiftr-st" data-st="c" src="/assets/img/screens/app-shiftr-c-800.webp" srcSet="/assets/img/screens/app-shiftr-c-480.webp 480w, /assets/img/screens/app-shiftr-c-800.webp 800w" sizes="62vw" width="1175" height="2560" alt="" loading="lazy" decoding="async" /><img className="shiftr-st" data-st="d" src="/assets/img/screens/app-shiftr-d-800.webp" srcSet="/assets/img/screens/app-shiftr-d-480.webp 480w, /assets/img/screens/app-shiftr-d-800.webp 800w" sizes="62vw" width="1175" height="2560" alt="" loading="lazy" decoding="async" /></figure>
              <figure className="phone" data-ui="" data-i="3"><img src="/assets/img/screens/app-ghid-capitole-800.webp" srcSet="/assets/img/screens/app-ghid-capitole-480.webp 480w, /assets/img/screens/app-ghid-capitole-800.webp 800w" sizes="62vw" width="1175" height="2560" alt="" loading="lazy" decoding="async" /></figure>
            </div>
            <div className="chap__tabs" role="group" aria-label="Alege capitolul">
              <button type="button" data-go="0" aria-pressed="true">Rutier</button>
              <button type="button" data-go="1" aria-pressed="false">Fișe</button>
              <button type="button" data-go="2" aria-pressed="false">ÎnGrafic</button>
              <button type="button" data-go="3" aria-pressed="false">Ghid</button>
            </div>
            <div className="chap__stage" aria-hidden="true">
              <figure className="phone chap__back is-on" data-ui="" data-for="0"><img src="/assets/img/screens/app-rutier-fisa-800.webp" srcSet="/assets/img/screens/app-rutier-fisa-800.webp 800w, /assets/img/screens/app-rutier-fisa-1175.webp 1175w" sizes="30svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" /></figure>
              <figure className="phone chap__back" data-ui="" data-for="1"><img src="/assets/img/screens/app-penal-module-800.webp" srcSet="/assets/img/screens/app-penal-module-800.webp 800w, /assets/img/screens/app-penal-module-1175.webp 1175w" sizes="30svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" /></figure>
              <figure className="phone chap__back chap__back--far" data-ui="" data-for="1"><img src="/assets/img/screens/app-rutier-module-800.webp" srcSet="/assets/img/screens/app-rutier-module-800.webp 800w, /assets/img/screens/app-rutier-module-1175.webp 1175w" sizes="30svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" /></figure>
              <div className="chap__device">
                <span className="hero__halo chap__halo"></span>
                <figure className="phone" data-ui="">
                  <div className="chap__screens">
                    <img className="is-on" src="/assets/img/screens/app-rutier-module-800.webp" srcSet="/assets/img/screens/app-rutier-module-800.webp 800w, /assets/img/screens/app-rutier-module-1175.webp 1175w" sizes="37svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" />
                    <img src="/assets/img/screens/app-legi-speciale-800.webp" srcSet="/assets/img/screens/app-legi-speciale-800.webp 800w, /assets/img/screens/app-legi-speciale-1175.webp 1175w" sizes="37svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" />
                    <div className="chap__shot shiftr-stack"><img className="shiftr-st is-on" data-st="a" src="/assets/img/screens/app-shiftr-a-800.webp" srcSet="/assets/img/screens/app-shiftr-a-800.webp 800w, /assets/img/screens/app-shiftr-a-1175.webp 1175w" sizes="37svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" /><img className="shiftr-st" data-st="b" src="/assets/img/screens/app-shiftr-b-800.webp" srcSet="/assets/img/screens/app-shiftr-b-800.webp 800w, /assets/img/screens/app-shiftr-b-1175.webp 1175w" sizes="37svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" /><img className="shiftr-st" data-st="c" src="/assets/img/screens/app-shiftr-c-800.webp" srcSet="/assets/img/screens/app-shiftr-c-800.webp 800w, /assets/img/screens/app-shiftr-c-1175.webp 1175w" sizes="37svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" /><img className="shiftr-st" data-st="d" src="/assets/img/screens/app-shiftr-d-800.webp" srcSet="/assets/img/screens/app-shiftr-d-800.webp 800w, /assets/img/screens/app-shiftr-d-1175.webp 1175w" sizes="37svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" /></div>
                    <img src="/assets/img/screens/app-ghid-capitole-800.webp" srcSet="/assets/img/screens/app-ghid-capitole-800.webp 800w, /assets/img/screens/app-ghid-capitole-1175.webp 1175w" sizes="37svh" width="1175" height="2560" alt="" loading="lazy" decoding="async" />
                  </div>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <Reviews />

        <section className="sec mut" id="mutari" aria-labelledby="mut-title">
          <div className="wrap split split--flip">
            <div className="copy">
              <h2 id="mut-title" className="h2">Mutări MAI. <span className="soft">Îți găsești omul la schimb.</span></h2>
              <p className="lead">Spui unde ești și unde vrei să ajungi. JAC îți arată primul colegul care vrea exact invers, iar dacă acceptă, vorbiți în privat.</p>
              <ul className="checks">
                <li><b>Poliție, Frontieră, Jandarmerie, ISU</b> și alte structuri, din toată țara.</li>
                <li><b>Chat pe armă și pe județ</b>, chat de echipaj și Speța zilei.</li>
                <li><b>Anunțul e anonim.</b> Numele tău se vede abia după ce o cerere e acceptată.</li>
              </ul>
              <div className="btns"><Link className="link-arrow" href="/mutari-mai/">Cum te muți în MAI</Link><Link className="link-arrow" href="/chat/">Vezi chatul</Link></div>
            </div>
            <Stage front="mutari-anonim" back="mutari-mesaj" backRight
              frontAlt="Secțiunea Mutări din JAC: anunțuri anonime, de tipul „Coleg din Cluj”, cu eticheta Potrivire perfectă pentru cei care vor exact locul tău."
              backAlt="Conversație privată în JAC între doi colegi care vor să facă schimb de locuri." />
          </div>
        </section>

        <section className="sec quick" id="structuri" aria-labelledby="str-title">
          <div className="wrap split">
            <div className="copy">
              <h2 id="str-title" className="h2">Îți alegi structura. <span className="soft">Vezi doar ce e al tău.</span></h2>
              <p className="lead">Poliție, Rutieră, Frontieră, Jandarmerie, dar și:</p>
              <ul className="quick__list">
                <li><Link href="/isu/"><b>ISU</b><span>265 de fapte la incendii, protecție civilă și Seveso, cu amenda</span></Link></li>
                <li><Link href="/penitenciare/"><b>Penitenciare (ANP)</b><span>78 de fișe: uz de armă, drepturi, pază, escortă</span></Link></li>
                <li><Link href="/mapn/"><b>Armată (MApN)</b><span>78 de fișe: statut, uz de armă, concedii, uniformă</span></Link></li>
              </ul>
            </div>
            <Stage front="anp-acasa" back="isu-legi" backRight
              frontAlt="Prima pagină din JAC pentru penitenciare: Uzul de armă, Drepturi și obligații, În serviciu, apoi legile în text integral."
              backAlt="Legile pentru ISU în JAC: Incendii, Prevenirea incendiilor, Protecția civilă, Situații de urgență și Seveso." />
          </div>
        </section>

        <section className="gal2" id="ghiduri" aria-labelledby="gal2-title" data-gallery="">
          <div className="gal2__pin">
            <div className="gal2__head wrap">
              <h2 id="gal2-title" className="gal2__title">Ghidurile vizuale.</h2>
              <p className="gal2__lead">Drone, droguri, pirotehnice, competiții sportive, fumat și câini periculoși: ce faci pas cu pas și cum recunoști, cu fotografii de identificare.</p>
            </div>
            <ul className="gal2__track" aria-label="Fotografii din ghidurile vizuale">
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/drona_c2-1000.webp" srcSet="/assets/img/ghiduri/drona_c2-600.webp 600w, /assets/img/ghiduri/drona_c2-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="O dronă semiprofesională pliabilă, cu cameră, fotografiată pe fond negru." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">CLASA C2</span><b>Dronă semiprofesională, până la 4 kg</b><small>Ghidul Drone</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/drona_fpv-1000.webp" srcSet="/assets/img/ghiduri/drona_fpv-600.webp 600w, /assets/img/ghiduri/drona_fpv-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="O dronă FPV de curse, cu cadru din carbon și elice expuse, lângă ochelarii de pilotaj." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">FĂRĂ CLASĂ, CONSTRUITĂ</span><b>Dronă FPV / de curse</b><small>Ghidul Drone</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/drog_cannabis-1000.webp" srcSet="/assets/img/ghiduri/drog_cannabis-600.webp 600w, /assets/img/ghiduri/drog_cannabis-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="Inflorescențe uscate de cannabis într-o pungă zip-lock, lângă o râșniță și foițe, cu o riglă de scară." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">DE RISC · TABELUL III</span><b>Cannabis (marijuana, „iarbă”)</b><small>Ghidul Droguri</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/drog_cocaina-1000.webp" srcSet="/assets/img/ghiduri/drog_cocaina-600.webp 600w, /assets/img/ghiduri/drog_cocaina-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="Pulbere albă de cocaină în pliculețe și folie, lângă un cântar electronic de buzunar, cu o riglă de scară." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">MARE RISC · TABELUL II</span><b>Cocaină</b><small>Ghidul Droguri</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/drog_ecstasy-1000.webp" srcSet="/assets/img/ghiduri/drog_ecstasy-600.webp 600w, /assets/img/ghiduri/drog_ecstasy-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="Comprimate colorate, ștanțate, de tip ecstasy într-o pungă, lângă câteva capsule, cu o riglă de scară." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">MARE RISC · TABELUL I</span><b>Comprimate tip ecstasy (MDMA)</b><small>Ghidul Droguri</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/piro_f1-1000.webp" srcSet="/assets/img/ghiduri/piro_f1-600.webp 600w, /assets/img/ghiduri/piro_f1-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="Articole pirotehnice din categoria F1, numerotate: steluțe, artificii de tort, pocnitori." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">PERMIS PUBLICULUI · DE LA 16 ANI</span><b>Categoria F1</b><small>Ghidul Pirotehnice</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/piro_facle-1000.webp" srcSet="/assets/img/ghiduri/piro_facle-600.webp 600w, /assets/img/ghiduri/piro_facle-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="Facle și fumigene de semnalizare, numerotate, pe fond negru." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">INTERZIS PUBLICULUI</span><b>Facle, fumigene, semnalizare (P1, P2)</b><small>Ghidul Pirotehnice</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/stadion_pirotehnice-1000.webp" srcSet="/assets/img/ghiduri/stadion_pirotehnice-600.webp 600w, /assets/img/ghiduri/stadion_pirotehnice-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="Facle, o cutie fumigenă, petarde și o baterie de artificii, numerotate, cu o riglă de scară." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">INTERZIS LA INTRARE</span><b>Pirotehnice la stadion</b><small>Ghidul Stadion</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/pit_bull-1000.webp" srcSet="/assets/img/ghiduri/pit_bull-600.webp 600w, /assets/img/ghiduri/pit_bull-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="Portretul unui Pit Bull, din profil și din față, pe fond negru." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">CATEGORIA I · OUG 55/2002</span><b>Pit Bull (American Pit Bull Terrier)</b><small>Ghidul Câini periculoși</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/arma_cat_b_scurta-1000.webp" srcSet="/assets/img/ghiduri/arma_cat_b_scurta-600.webp 600w, /assets/img/ghiduri/arma_cat_b_scurta-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="Un pistol și un revolver cu tocurile lor și o cutie de cartușe, numerotate, pe fond negru." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">CATEGORIA B · LEGEA 295/2004</span><b>Pistol și revolver</b><small>Ghidul Arme</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/vanatoare_termoviziune-1000.webp" srcSet="/assets/img/ghiduri/vanatoare_termoviziune-600.webp 600w, /assets/img/ghiduri/vanatoare_termoviziune-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="Armă de vânătoare cu lunetă cu termoviziune, lângă imaginea termică a unui mistreț." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">METODĂ INTERZISĂ · LEGEA 407/2006</span><b>Luneta cu termoviziune</b><small>Ghidul Vânătoare</small></figcaption>
                </figure>
              </li>
              <li className="gal2__item">
                <figure>
                  <img src="/assets/img/ghiduri/pescuit_setca-1000.webp" srcSet="/assets/img/ghiduri/pescuit_setca-600.webp 600w, /assets/img/ghiduri/pescuit_setca-1000.webp 1000w" sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt="O setcă întinsă pe fond negru, cu plute și plumbi numerotați." loading="lazy" decoding="async" />
                  <figcaption><span className="mono">UNEALTĂ DE BRACONAJ · LEGEA 176/2024</span><b>Setca</b><small>Ghidul Pescuit</small></figcaption>
                </figure>
              </li>
            </ul>
            <p className="gal2__note wrap">Ghidurile au scop exclusiv educativ și de identificare. Fotografiile sunt ilustrații.</p>
          </div>
        </section>

        <section className="sec sec--tight quick" aria-labelledby="quick-title">
          <div className="wrap">
            <h2 id="quick-title" className="h2">Răspunsuri rapide.</h2>
            <ul className="quick__list">
              <li><Link href="/program-ture/"><b>Câte ore ies pe 12/24 cu 12/48?</b><span>Calculator de ture pentru 2027</span></Link></li>
              <li><Link href="/norma-ore-2027/"><b>Câte ore are fiecare lună din 2027?</b><span>Norma, cu sărbătorile scăzute</span></Link></li>
              <li><Link href="/punct-amenda/"><b>Cât este punctul-amendă?</b><span>216,25 lei și amenzile pe clase</span></Link></li>
              <li><Link href="/plata-amenda-15-zile/"><b>Cât se plătește în 15 zile?</b><span>Jumătate din minimul amenzii</span></Link></li>
              <li><Link href="/concurs-contraventii/"><b>Cum se cumulează amenzile?</b><span>Concursul de contravenții, cu exemple</span></Link></li>
              <li><Link href="/intrebari/"><b>Ai altă întrebare?</b><span>Legislație, ture și mutări, cu articolul de lege</span></Link></li>
            </ul>
          </div>
        </section>

        <section className="pro2" aria-labelledby="pro-title" data-in="">
          <div className="wrap pro2__inner">
            <Laurels />
            <h2 id="pro-title" className="pro2__title">Perioada fondatorilor.</h2>
            <p className="pro2__text">Intră cu Google în aplicație până pe 15 ianuarie 2027 și devii Fondator: ai toate funcțiile PRO gratuit până la lansarea comercială, apoi încă 30 de zile (sau 60, într-un echipaj). După aceea păstrezi prețul de fondator, 5 lei pe lună sau 50 lei pe an, cât timp abonamentul rămâne activ.</p>
            <p className="pro2__text">Fără PRO, de la lansarea comercială rămân gratuite doar 8 dintre legile speciale, cu <b>accesări limitate pe lună</b>. Cu PRO, le deschizi pe toate, oricând, <b>fără limită</b>.</p>
            <div className="plans2" data-plans="">
              <h3 className="sr-only">Prețuri</h3>
              <div className="plans2__names" role="group" aria-label="Alege planul">
                <button type="button" data-plan="echipaj" aria-pressed="true">Echipaj</button>
                <button type="button" data-plan="fondator" aria-pressed="false">Fondator</button>
                <button type="button" data-plan="pro" aria-pressed="false">PRO</button>
                <button type="button" data-plan="basic" aria-pressed="false">Basic</button>
              </div>
              <div className="plans2__stage" aria-live="polite">
                <fieldset className="plans2__bill">
                  <legend className="sr-only">Cum plătești</legend>
                  <label><input type="radio" name="bill" value="an" defaultChecked /> Anual</label>
                  <label><input type="radio" name="bill" value="luna" /> Lunar</label>
                </fieldset>
                <section className="plans2__plan" data-for-plan="echipaj" aria-label="Echipaj">
                  <div data-bill="an">
                    <p className="plans2__price"><span className="plans2__fig"><b className="mono">3,33 lei</b><sup className="plans2__off mono">−66,67%</sup></span><span>pe lună, de persoană, plătit anual</span></p>
                    <p className="plans2__save"><b>40 lei pe an</b>de om · 11 bani pe zi</p>
                    <p className="plans2__text">Cel mai mic preț din JAC. Tu și colegii de tură, 2–4 oameni, plătiți o dată pe an: 160 lei pentru un echipaj complet, de 4. PRO complet pentru fiecare.</p>
                  </div>
                  <div data-bill="luna">
                    <p className="plans2__price"><span className="plans2__fig"><b className="mono">7 lei</b><sup className="plans2__off mono">−30%</sup></span><span>pe lună, de persoană</span></p>
                    <p className="plans2__save"><b>28 lei pe lună</b>pentru un echipaj de 4</p>
                    <p className="plans2__text">Plătiți lună de lună, fără angajament. Trecut pe anual, fiecare economisește 44 de lei pe an.</p>
                  </div>
                </section>
                <section className="plans2__plan" data-for-plan="fondator" aria-label="Fondator">
                  <div data-bill="an">
                    <p className="plans2__price"><span className="plans2__fig"><b className="mono">4,17 lei</b><sup className="plans2__off mono">−58,33%</sup></span><span>pe lună, plătit anual</span></p>
                    <p className="plans2__save"><b>50 lei pe an</b>· 14 bani pe zi</p>
                    <p className="plans2__text">Prețul de fondator, fără să ai nevoie de echipaj: jumătate din PRO și încă 10 lei economisiți plătind anual. Rămâne al tău cât timp abonamentul e activ.</p>
                  </div>
                  <div data-bill="luna">
                    <p className="plans2__price"><span className="plans2__fig"><b className="mono">5 lei</b><sup className="plans2__off mono">−50%</sup></span><span>pe lună</span></p>
                    <p className="plans2__save"><b>60 lei pe an</b>plătiți lună de lună</p>
                    <p className="plans2__text">Tot ce are PRO, la jumătate de preț, lună de lună. Prețul de fondator rămâne cât timp abonamentul e activ; dacă îl oprești, revii la prețul PRO.</p>
                  </div>
                </section>
                <section className="plans2__plan" data-for-plan="pro" aria-label="PRO">
                  <div data-bill="an">
                    <p className="plans2__price"><span className="plans2__fig"><b className="mono">8,33 lei</b><sup className="plans2__off mono">−16,67%</sup></span><span>pe lună, plătit anual</span></p>
                    <p className="plans2__save"><b>100 lei pe an</b>· 27 de bani pe zi</p>
                    <p className="plans2__text">Toate modulele PRO, ghidurile vizuale, ghidul operativ și calculele avansate din ÎnGrafic. Plătit anual, economisești 20 de lei.</p>
                  </div>
                  <div data-bill="luna">
                    <p className="plans2__price"><span className="plans2__fig"><b className="mono">10 lei</b></span><span>pe lună</span></p>
                    <p className="plans2__save"><b>120 lei pe an</b>plătiți lună de lună</p>
                    <p className="plans2__text">Toate modulele PRO, ghidurile vizuale, ghidul operativ și calculele avansate din ÎnGrafic: soldul, recuperările, orele manuale, concediile și medicalele. Fără angajament.</p>
                  </div>
                </section>
                <section className="plans2__plan" data-for-plan="basic" aria-label="Basic">
                  <p className="plans2__price"><b className="mono">0 lei</b><span>gratuit, fără reclame</span></p>
                  <p className="plans2__text">8 legi speciale, legislația integrală, ghidul vizual Fumat și calendarul ÎnGrafic. Acum, cele 8 legi se deschid fără limită; de la lansarea comercială vor avea un număr limitat de accesări pe lună. Codul rutier, Codul penal, celelalte ghiduri vizuale și ghidul operativ sunt în PRO, nelimitat, de la 3,33 lei pe lună în echipaj.</p>
                </section>
              </div>
            </div>
            <p className="plans2__fine">Anual plătești o dată și iese mai ieftin; lunar plătești lună de lună și te oprești oricând. Reducerile sunt calculate față de prețul standard, 10 lei pe lună (120 de lei pe an). Plata se face în aplicație, prin Google Play sau App Store, după lansarea comercială. Pe acest site nu se fac plăți.</p>
            <a className="plans2__compare" href="#compara" data-open-compare="">Compară planurile</a>
            <dialog className="cmp" id="compara" aria-labelledby="cmp-title">
              <div className="cmp__head">
                <h3 id="cmp-title" className="cmp__title" tabIndex="-1" autoFocus>Basic sau PRO</h3>
                <a className="cmp__close" href="#pro-title" data-close-compare="" aria-label="Închide comparația">Închide</a>
              </div>
              <p className="cmp__lead">PRO e același pentru PRO, Fondator și Echipaj; diferă doar prețul.</p>
              <div className="cmp__scroll">
                <table className="cmp__table">
                  <caption className="sr-only">Ce include Basic și ce include PRO</caption>
                  <thead><tr><th scope="col">Funcție</th><th scope="col">Basic</th><th scope="col">PRO</th></tr></thead>
                  <tbody>
                    <tr className="cmp__group"><th scope="rowgroup" colSpan="3">Legislație</th></tr>
                    <tr><th scope="row">8 legi speciale de bază<small>Legea 61/1991, 60/1991, 4/2008, 349/2002, 217/2003, 54/2012, OUG 55/2002 și OUG 97/2005. În Basic, accesările vor fi limitate pe lună de la lansarea comercială.</small></th><td>limitat, de la lansare</td><td className="cmp__pro">nelimitat</td></tr>
                    <tr><th scope="row">Celelalte 14 legi speciale<small>arme, droguri, pirotehnice, silvic, drone, pescuit, vânătoare, pază, mediu, animale, alegeri și altele</small></th><td className="cmp__no">—</td><td className="cmp__pro">Da</td></tr>
                    <tr><th scope="row">Codul penal, CPP și procedura operativă<small>4 module, 1.369 de articole</small></th><td className="cmp__no">—</td><td className="cmp__pro">Da</td></tr>
                    <tr><th scope="row">Regim rutier, cu amenda calculată<small>10 module, 1.015 fapte și proceduri</small></th><td className="cmp__no">—</td><td className="cmp__pro">Da</td></tr>
                    <tr><th scope="row">Legislație integrală<small>65 de acte, în text complet</small></th><td>Da</td><td className="cmp__pro">Da</td></tr>
                    <tr><th scope="row">Căutare în toate fișele<small>din ecranul Acasă</small></th><td className="cmp__no">—</td><td className="cmp__pro">Da</td></tr>
                    <tr><th scope="row">Favorite</th><td>până la 5</td><td className="cmp__pro">nelimitat</td></tr>
                    <tr className="cmp__group"><th scope="rowgroup" colSpan="3">Pe teren</th></tr>
                    <tr><th scope="row">Ghiduri vizuale<small>Basic: doar Fumat · PRO: toate 12, de la Drone și Droguri la Arme, Adunări publice și Trotinete</small></th><td>1</td><td className="cmp__pro">toate 12</td></tr>
                    <tr><th scope="row">Ghidul operativ<small>15 capitole, spețe și tipizate</small></th><td className="cmp__no">—</td><td className="cmp__pro">Da</td></tr>
                    <tr className="cmp__group"><th scope="rowgroup" colSpan="3">ÎnGrafic</th></tr>
                    <tr><th scope="row">Calendarul, norma și orele lucrate</th><td>Da</td><td className="cmp__pro">Da</td></tr>
                    <tr><th scope="row">Programul generat, widgeturile și alarmele de tură</th><td>Da</td><td className="cmp__pro">Da</td></tr>
                    <tr><th scope="row">Soldul de ore suplimentare</th><td className="cmp__no">—</td><td className="cmp__pro">Da</td></tr>
                    <tr><th scope="row">Recuperări și ore aduse din altă aplicație</th><td className="cmp__no">—</td><td className="cmp__pro">Da</td></tr>
                    <tr><th scope="row">Concedii și medicale calculate automat</th><td className="cmp__no">—</td><td className="cmp__pro">Da</td></tr>
                    <tr className="cmp__group"><th scope="rowgroup" colSpan="3">Contul</th></tr>
                    <tr><th scope="row">Reclame</th><td>Nu</td><td className="cmp__pro">Nu</td></tr>
                    <tr><th scope="row">Avatarul cu lauri aurii</th><td className="cmp__no">—</td><td className="cmp__pro">Da</td></tr>
                  </tbody>
                </table>
              </div>
            </dialog>
            <MainCta className="pro2__link" />
          </div>
        </section>
      </main>
      <SiteFooter />
      <PageEffects page="home" />
    </>
  );
}
