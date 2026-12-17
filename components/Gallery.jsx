/* The guides' photographs, as one strip. The home page shows a few of them, /ghiduri-vizuale/ shows all. */
const PHOTOS = [
  ["drona_c2", "CLASA C2", "Dronă semiprofesională, până la 4 kg", "Drone", "O dronă semiprofesională pliabilă, cu cameră, fotografiată pe fond negru."],
  ["drona_fpv", "FĂRĂ CLASĂ, CONSTRUITĂ", "Dronă FPV / de curse", "Drone", "O dronă FPV de curse, cu cadru din carbon și elice expuse, lângă ochelarii de pilotaj."],
  ["drog_cannabis", "DE RISC · TABELUL III", "Cannabis (marijuana, „iarbă”)", "Droguri", "Inflorescențe uscate de cannabis într-o pungă zip-lock, lângă o râșniță și foițe, cu o riglă de scară."],
  ["drog_cocaina", "MARE RISC · TABELUL II", "Cocaină", "Droguri", "Pulbere albă de cocaină în pliculețe și folie, lângă un cântar electronic de buzunar, cu o riglă de scară."],
  ["drog_ecstasy", "MARE RISC · TABELUL I", "Comprimate tip ecstasy (MDMA)", "Droguri", "Comprimate colorate, ștanțate, de tip ecstasy într-o pungă, lângă câteva capsule, cu o riglă de scară."],
  ["piro_f1", "PERMIS PUBLICULUI · DE LA 16 ANI", "Categoria F1", "Pirotehnice", "Articole pirotehnice din categoria F1, numerotate: steluțe, artificii de tort, pocnitori."],
  ["piro_facle", "INTERZIS PUBLICULUI", "Facle, fumigene, semnalizare (P1, P2)", "Pirotehnice", "Facle și fumigene de semnalizare, numerotate, pe fond negru."],
  ["stadion_pirotehnice", "INTERZIS LA INTRARE", "Pirotehnice la stadion", "Stadion", "Facle, o cutie fumigenă, petarde și o baterie de artificii, numerotate, cu o riglă de scară."],
  ["pit_bull", "CATEGORIA I · OUG 55/2002", "Pit Bull (American Pit Bull Terrier)", "Câini periculoși", "Portretul unui Pit Bull, din profil și din față, pe fond negru."],
  ["arma_cat_b_scurta", "CATEGORIA B · LEGEA 295/2004", "Pistol și revolver", "Arme", "Un pistol și un revolver cu tocurile lor și o cutie de cartușe, numerotate, pe fond negru."],
  ["vanatoare_termoviziune", "METODĂ INTERZISĂ · LEGEA 407/2006", "Luneta cu termoviziune", "Vânătoare", "Armă de vânătoare cu lunetă cu termoviziune, lângă imaginea termică a unui mistreț."],
  ["pescuit_setca", "UNEALTĂ DE BRACONAJ · LEGEA 176/2024", "Setca", "Pescuit", "O setcă întinsă pe fond negru, cu plute și plumbi numerotați."],
];

export default function Gallery({ title, lead, only, pinned = false, children }) {
  const photos = only ? PHOTOS.filter(([img]) => only.includes(img)) : PHOTOS;
  return (
    <section className="gal2" id="fotografii" aria-labelledby="gal2-title" {...(pinned ? { "data-gallery": "" } : {})}>
      <div className="gal2__pin">
        <div className="gal2__head wrap">
          <h2 id="gal2-title" className="gal2__title">{title}</h2>
          <div className="gal2__lead"><p>{lead}</p>{children}</div>
        </div>
        <ul className="gal2__track" aria-label="Fotografii din ghidurile vizuale" {...(pinned ? {} : { tabIndex: 0 })}>
          {photos.map(([img, tag, name, guide, alt]) => (
            <li className="gal2__item" key={img}>
              <figure>
                <img src={`/assets/img/ghiduri/${img}-1000.webp`} srcSet={`/assets/img/ghiduri/${img}-600.webp 600w, /assets/img/ghiduri/${img}-1000.webp 1000w`} sizes="(min-width: 1024px) 90svh, 86vw" width="1000" height="622" alt={alt} loading="lazy" decoding="async" />
                <figcaption><span className="mono">{tag}</span><b>{name}</b><small>Ghidul {guide}</small></figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="gal2__note wrap">Ghidurile au scop exclusiv educativ și de identificare. Fotografiile sunt ilustrații.</p>
      </div>
    </section>
  );
}
