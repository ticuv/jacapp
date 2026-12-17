import Link from "next/link";
import Article, { Table } from "@/components/Article";
import { Stage } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

const P = {
  slug: "chat",
  crumb: "Chat",
  title: "Chat pentru polițiști, jandarmi, pompieri, ANP și MApN | JAC",
  description: "Chatul din aplicația JAC: un canal național, canalul armei și al județului tău, chat de echipaj, mesaje private, Speța zilei și anunțuri de mutare între colegi din MAI.",
};
export const metadata = pageMeta(P);

const FAQ = [
  ["Cine poate intra în chatul JAC?", "Chatul e făcut pentru colegii din Poliție, Poliția de Frontieră, Jandarmerie, ISU, penitenciare, MApN și din alte structuri. Îți trebuie aplicația JAC, un cont Google sau Apple și acceptarea regulilor."],
  ["Cât costă chatul?", "Acum este deschis tuturor, fără plată. Dacă accesul se schimbă, vei fi anunțat în aplicație înainte."],
  ["Ce nume văd ceilalți?", "Prenumele și inițiala numelui, de exemplu „Ion P.”. Arma și județul le arăți lângă nume doar dacă vrei. În Mutări, anunțul tău e anonim: apare „Coleg din Cluj”."],
  ["Cât timp rămân mesajele?", "Mesajele se șterg automat după 45 de zile."],
  ["Ce fac dacă mă deranjează cineva?", "Raportezi mesajul sau blochezi persoana. Un mesaj care strânge 5 raportări valabile de la colegi se ascunde automat, iar cine e sancționat poate contesta din aplicație."],
  ["Pot găsi un coleg pentru mutare?", "Da. Secțiunea Mutări din chat arată unde vor să se mute colegii și îți pune primele anunțurile care se potrivesc cu al tău."],
];

export default function ChatPage() {
  return (
    <Article
      {...P}
      h1={<>Chatul colegilor, <span className="soft">pe armă și pe județ.</span></>}
      answer={<>JAC are un chat pentru <b>polițiști, jandarmi și pompieri</b>: un canal național, canalul armei și al județului tău, chat de echipaj și mesaje private. Tot acolo găsești colegi pentru mutări.</>}
      aside={<Stage front="chat-lista" back="chat-toti" backRight priority
        frontAlt="Lista de conversații din chatul JAC: Mutări, Anunțuri, mesaje private, canalele #Toți, #Poliție și #Iași și Speța zilei."
        backAlt="Canalul național #Toți din chatul JAC, cu mesaje între colegi din mai multe arme." />}
      faq={FAQ}
      cta="Vorbește cu colegii tăi."
    >
      <section aria-labelledby="canale">
        <h2 id="canale">Ce găsești în chat</h2>
        <Table
          caption="Canalele din chatul JAC"
          head={["Canal", "Pentru ce e bun", "Cine îl vede"]}
          rows={[
            ["#Toți", "Discuții între toate armele, din toată țara", "Toți colegii din chat"],
            ["Canalul armei", "Poliție, Frontieră, Jandarmerie, ISU, ANP, MApN și celelalte", "Cei care au ales aceeași armă"],
            ["Canalul județului", "Discuții din județul tău", "Cei care au ales același județ"],
            ["Echipajul", "Tu și colegii de tură", "Doar membrii echipajului"],
            ["Mesaje private", "Conversații unu la unu", "Doar voi doi"],
            ["Speța zilei", "O situație din teren: spui cum ai proceda", "Speța o văd toți; răspunsul tău nu e public"],
            ["Mutări", "Anunțuri de mutare și colegi la schimb", "Toți colegii din chat"],
          ]}
        />
        <p>Echipa JAC poate vedea canalele și mesajele raportate, pentru moderare.</p>
      </section>
      <section aria-labelledby="mutari">
        <h2 id="mutari">Mutări, fără să cauți prin sute de comentarii</h2>
        <p>Spui unde ești și unde vrei să ajungi. Aplicația compară anunțurile și îți arată primul colegul care vrea exact invers. Anunțurile sunt anonime: apare „Coleg din Cluj”, nu numele. Îi trimiți o cerere, iar dacă acceptă, vă vedeți numele și vorbiți în privat.</p>
        <p><Link className="link-arrow" href="/mutari-mai/">Cum te muți în MAI, la cerere sau la schimb</Link></p>
      </section>
      <section aria-labelledby="reguli">
        <h2 id="reguli">Regulile, pe scurt</h2>
        <ul className="checks">
          <li><b>Respect între colegi</b>, fără jigniri, amenințări sau politică.</li>
          <li><b>Fără CNP-uri și fără informații clasificate.</b> Aplicația te întreabă înainte de trimitere dacă pare că ai scris un CNP.</li>
          <li><b>Fără spam și reclame.</b></li>
        </ul>
        <p>Varianta completă e în <a href="/legal/chat.html">regulile și termenii chatului</a>.</p>
      </section>
    </Article>
  );
}
