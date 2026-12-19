"use client";
import { useEffect, useState } from "react";
import { PLAY_URL, APPSTORE_URL } from "@/components/ui";

export default function InviteButtons() {
  const [cod, setCod] = useState(null);
  useEffect(() => {
    const citeste = () => {
      const c = window.location.hash.slice(1).replace(/[^a-z0-9]/gi, "").toUpperCase();
      setCod(/^[A-Z0-9]{10}$/.test(c) ? c : "");
    };
    citeste();
    window.addEventListener("hashchange", citeste);
    return () => window.removeEventListener("hashchange", citeste);
  }, []);
  return (
    <>
      <p className="lead">
        {cod ? <>În JAC, intră în Chat → Grupuri → Am un cod și scrie <b>{`${cod.slice(0, 5)}-${cod.slice(5)}`}</b>. Sau apasă „Deschide în JAC”.</>
          : cod === "" ? "Linkul nu are codul întreg. Cere-i colegului tău altul." : "Deschide grupul în aplicație."}
      </p>
      {cod ? <p>Intri în grup după ce te acceptă cel care te-a invitat. Ai nevoie de JAC cel puțin 1.2.0 pe Android sau 1.3.4 pe iPhone.</p> : null}
      <div className="btns">
        {cod ? <a className="btn btn--primary" href={`jac://grup/${cod}`}><span>Deschide în JAC</span></a> : null}
        <a className="btn btn--glass" href={PLAY_URL}>JAC pentru Android</a>
        <a className="btn btn--glass" href={APPSTORE_URL}>JAC pentru iPhone</a>
      </div>
    </>
  );
}
