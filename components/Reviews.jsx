import { APPSTORE_URL, AppleMark, GooglePlayMark, PLAY_URL } from "./ui";
import { FIVE_STAR, RATINGS, REVIEWS } from "@/lib/reviews";

const STORE = { play: ["Google Play", PLAY_URL, GooglePlayMark], ios: ["App Store", APPSTORE_URL, AppleMark] };

export function Stars() {
  return (
    <span className="stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 24 24"><path fill="currentColor" d="m12 1.8 3.1 6.6 7.1.9-5.2 5 1.3 7.1L12 17.9l-6.3 3.5L7 14.3l-5.2-5 7.1-.9z" /></svg>)}
    </span>
  );
}

/* The first thing on the page: the score, linking down to what people wrote. */
export function RatingLine() {
  return (
    <a className="rating" href="#recenzii">
      <Stars /><span>Peste <b>{FIVE_STAR}</b> de evaluări de 5 stele</span>
    </a>
  );
}

export default function Reviews() {
  return (
    <section className="revs" id="recenzii" aria-labelledby="revs-title">
      <div className="wrap">
        <div className="revs__head">
          <h2 id="revs-title" className="h2">Ce spun cei <span className="soft">care o folosesc.</span></h2>
          <div className="revs__scores">
            {["play", "ios"].map((k) => {
              const [name, href, Mark] = STORE[k];
              return (
                <a key={k} className="revs__score" href={href} rel="noopener" aria-label={`${name}: media ${RATINGS[k].avg} din 5, din ${RATINGS[k].total} de evaluări`}>
                  <b>{RATINGS[k].avg}</b>
                  <span><Stars /><span className="revs__store"><Mark />{name}</span><small>{RATINGS[k].total} de evaluări</small></span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <ul className="revs__list" tabIndex="0" aria-label="Recenzii din Google Play și App Store">
        {REVIEWS.map(([k, who, text]) => {
          const Mark = STORE[k][2];
          return (
            <li key={who}>
              <Stars /><span className="sr-only">5 stele din 5</span>
              <blockquote>{text}</blockquote>
              <p className="revs__who"><b>{who}</b><span className="revs__store"><Mark />{STORE[k][0]}</span></p>
            </li>
          );
        })}
      </ul>
      <div className="wrap"><p className="fine">Recenzii publice din Google Play și App Store. Cifre din {RATINGS.checked}.</p></div>
    </section>
  );
}

/* One review beside the feature it talks about */
export function Quote({ who }) {
  const [k, name, text] = REVIEWS.find((r) => r[1] === who);
  const Mark = STORE[k][2];
  return (
    <figure className="quote">
      <blockquote>{text}</blockquote>
      <figcaption className="revs__who"><b>{name}</b><span className="revs__store"><Mark />{STORE[k][0]}</span></figcaption>
    </figure>
  );
}

/* The same, between two sections of a module page */
export function QuoteBand({ who }) {
  return <div className="quote-band wrap"><Quote who={who} /></div>;
}
