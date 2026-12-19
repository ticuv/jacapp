import Link from "next/link";
import InviteButtons from "./InviteButtons";

// Pagina din linkul de invitație la un grup privat: /grup/#COD. Codul stă după „#”, deci nu ajunge la server.
export const metadata = { title: "Invitație într-un grup | JAC", robots: { index: false }, referrer: "no-referrer" };

export default function GrupPage() {
  return (
    <main className="nf">
      <Link className="brand" href="/" aria-label="JAC, pagina principală">
        <span className="brand__mark"><img src="/assets/img/logo-white-64.webp" width="20" height="27" alt="" /></span>
        <span>JAC</span>
      </Link>
      <h1 className="h2">Ai fost invitat într-un grup.</h1>
      <InviteButtons />
    </main>
  );
}
