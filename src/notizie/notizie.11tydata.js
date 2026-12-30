// Le notizie mantengono gli stessi indirizzi del vecchio sito WordPress:
// /anno/mese/giorno/titolo/
// Con il campo «Indirizzo dell'articolo» del pannello /admin si può scegliere un indirizzo diverso:
// - una parola o più parole con trattini (es. report-2025-2026) → /anno/mese/giorno/report-2025-2026/
// - un percorso che contiene «/» (es. /report-2025-2026/ o notizie/report) → esattamente quell'indirizzo
// Il vecchio indirizzo resta valido: viene reindirizzato al nuovo (vedi src/redirects.njk).
const p = (n) => String(n).padStart(2, "0");
const conData = (data, nome) => {
  const d = new Date(data.page.date);
  return `/${d.getUTCFullYear()}/${p(d.getUTCMonth() + 1)}/${p(d.getUTCDate())}/${nome}/`;
};
const pulisci = (s) => String(s || "").trim().toLowerCase();

export default {
  layout: "layouts/articolo.njk",
  eleventyComputed: {
    indirizzo_originale: (data) => conData(data, data.page.fileSlug),
    permalink: (data) => {
      const scelto = pulisci(data.indirizzo);
      if (!scelto) return conData(data, data.page.fileSlug);
      if (scelto.includes("/")) return "/" + scelto.replace(/^\/+|\/+$/g, "") + "/";
      return conData(data, scelto);
    },
  },
};
