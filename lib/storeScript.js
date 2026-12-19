/* The download window, inlined in <head> so it works from the first tap: it does not wait for the page's scripts,
   and a blocked or slow bundle cannot break it. Without any script, "Descarcă acum" is a link to #descarca and CSS
   shows the same window (.store:target). On an iPhone, if an App Store link leaves the page on screen (browsers inside
   Facebook, Instagram or TikTok can refuse to switch apps), the window opens with the ways around it. */
function store() {
  const d = document, root = d.documentElement;
  if (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) root.classList.add("ios");
  const dlg = () => d.getElementById("descarca");
  let opener = null;
  const open = (from) => {
    const s = dlg();
    if (!s || typeof s.showModal !== "function") return false;
    if (!s.open) { opener = from; s.showModal(); root.style.overflow = "hidden"; const t = s.querySelector(".store__title"); if (t) t.focus({ preventScroll: true }); }
    return true;
  };
  d.addEventListener("click", (e) => {
    const el = e.target.closest ? e.target : e.target.parentElement, s = dlg();
    if (!el) return;
    const btn = el.closest("[data-open-store]");
    if (btn) { if (open(btn)) { e.preventDefault(); e.stopPropagation(); } return; }
    if (s && s.open && (el === s || el.closest("[data-close-store]"))) { e.preventDefault(); e.stopPropagation(); s.close(); return; }
    const copy = el.closest("[data-copy-store]");
    if (copy) {
      const done = () => { copy.textContent = "Link copiat"; setTimeout(() => { copy.textContent = "Copiază linkul"; }, 2500); };
      const pick = () => { const r = d.createRange(); r.selectNodeContents(s.querySelector(".store__url")); const g = getSelection(); g.removeAllRanges(); g.addRange(r); if (d.execCommand("copy")) done(); };
      if (navigator.clipboard) navigator.clipboard.writeText(copy.getAttribute("data-copy-store")).then(done, pick); else pick();
      return;
    }
    const link = el.closest('a[href*="apps.apple.com"]');
    if (link && root.classList.contains("ios")) {
      let left = false;
      const gone = () => { left = true; };
      d.addEventListener("visibilitychange", gone, { once: true });
      window.addEventListener("pagehide", gone, { once: true });
      setTimeout(() => {
        d.removeEventListener("visibilitychange", gone); window.removeEventListener("pagehide", gone);
        if (!left && open(link)) dlg().classList.add("is-stuck");
      }, 2500);
    }
  }, true);
  d.addEventListener("close", (e) => {
    if (e.target !== dlg()) return;
    root.style.overflow = ""; e.target.classList.remove("is-stuck");
    if (opener) opener.focus({ preventScroll: true });
  }, true);
}

export const STORE_SCRIPT = `(${store.toString()})()`;
