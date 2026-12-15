"use client";
import { useState } from "react";
import { MONTHS, PATTERNS, monthNorm, monthPlan, holidays } from "@/lib/norma";

const LETTER = { Z: "tură de zi", N: "tură de noapte", 24: "tură de 24 de ore" };
const YEAR = 2027;

/* The shift calculator: pattern + first shift, one month at a time. Works on plain dates, nothing is saved or sent. */
export default function ShiftCalc() {
  const [pid, setPid] = useState(PATTERNS[0].id);
  const [first, setFirst] = useState(`${YEAR}-01-01`);
  const [hour, setHour] = useState(7);
  const [month, setMonth] = useState(1);
  const pattern = PATTERNS.find((p) => p.id === pid);
  const start = Date.parse(`${first}T00:00:00Z`);
  const { days, worked } = monthPlan(pattern, Number.isNaN(start) ? Date.UTC(YEAR, 0, 1) : start, hour, YEAR, month);
  const norm = monthNorm(YEAR, month).hours;
  const diff = worked - norm;
  const off = new Set(holidays(YEAR).map(([t]) => t));
  const pad = (new Date(days[0].t).getUTCDay() + 6) % 7;

  return (
    <div className="scalc" role="group" aria-label="Calculator de ture">
      <div className="scalc__form">
        <label>Tiparul<select value={pid} onChange={(e) => setPid(e.target.value)}>{PATTERNS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <label>Prima tură<input type="date" value={first} min={`${YEAR - 1}-01-01`} max={`${YEAR}-12-31`} onChange={(e) => setFirst(e.target.value)} /></label>
        <label>Începe la<select value={hour} onChange={(e) => setHour(Number(e.target.value))}>{[6, 7, 8, 18, 19, 20].map((h) => <option key={h} value={h}>{String(h).padStart(2, "0")}:00</option>)}</select></label>
        <label>Luna<select value={month} onChange={(e) => setMonth(Number(e.target.value))}>{MONTHS.map((m, i) => <option key={m} value={i + 1}>{m} {YEAR}</option>)}</select></label>
      </div>
      <dl className="scalc__out" aria-live="polite">
        <div><dt>Ore lucrate</dt><dd>{worked}h</dd></div>
        <div><dt>Norma lunii</dt><dd>{norm}h</dd></div>
        <div><dt>{diff >= 0 ? "Peste normă" : "Sub normă"}</dt><dd>{diff > 0 ? "+" : ""}{diff}h</dd></div>
      </dl>
      <ol className="scalc__cal" aria-label={`Turele din ${MONTHS[month - 1].toLowerCase()} ${YEAR}`}>
        {["L", "Ma", "Mi", "J", "V", "S", "D"].map((d) => <li key={d} className="scalc__wd" aria-hidden="true">{d}</li>)}
        {days.map((d, i) => (
          <li key={d.t} className={[d.start && `is-${d.start === "24" ? "full" : d.start.toLowerCase()}`, off.has(d.t) && "is-off"].filter(Boolean).join(" ")}
            style={i ? undefined : { gridColumnStart: pad + 1 }} aria-label={`${i + 1}: ${d.start ? LETTER[d.start] : "liber"}${off.has(d.t) ? ", sărbătoare legală" : ""}`}>
            <span>{i + 1}</span><b>{d.start || "–"}</b>
          </li>
        ))}
      </ol>
      <p className="fine">Z = zi, N = noapte, 24 = tură de 24 de ore, cifra aurie = sărbătoare legală. Turele de noapte se împart la miezul nopții între cele două zile. Rezultat orientativ.</p>
    </div>
  );
}
