// Archivio condiviso per biglietti ed estrazione finale (Netlify Blobs).
// GET  /api/dati  -> { tickets, final, updated }
// PUT  /api/dati  -> salva
import { getStore } from "@netlify/blobs";

const KEY = "dati";
const json = (data, status = 200) =>
  Response.json(data, { status, headers: { "cache-control": "no-store" } });

export default async (req) => {
  // "strong": ogni lettura vede subito l'ultimo salvataggio (di default Netlify Blobs può restituire dati vecchi fino a ~60s)
  const store = getStore({ name: "lotteria-italia-2026", consistency: "strong" });

  if (req.method === "GET") {
    return json((await store.get(KEY, { type: "json" })) ?? {});
  }

  if (req.method === "PUT") {
    let body;
    try { body = await req.json(); } catch { return json({ error: "Dati non validi" }, 400); }

    const next = { ...((await store.get(KEY, { type: "json" })) ?? {}) };
    for (const k of ["tickets", "final"]) {
      if (typeof body[k] === "string" && body[k].length <= 20000) next[k] = body[k];
    }
    next.updated = new Date().toISOString();
    await store.setJSON(KEY, next);
    return json(next);
  }

  return json({ error: "Metodo non permesso" }, 405);
};

export const config = { path: "/api/dati" };
