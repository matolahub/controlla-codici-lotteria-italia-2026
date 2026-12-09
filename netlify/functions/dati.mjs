// Archivio condiviso per biglietti ed estrazione finale (Netlify Blobs).
// GET  /api/dati  -> { tickets, final, updated }
// PUT  /api/dati  -> salva; richiede l'header x-pin uguale alla variabile d'ambiente EDIT_PIN
import { getStore } from "@netlify/blobs";

const KEY = "dati";
const json = (data, status = 200) =>
  Response.json(data, { status, headers: { "cache-control": "no-store" } });

export default async (req) => {
  const store = getStore("lotteria-italia-2026");

  if (req.method === "GET") {
    return json((await store.get(KEY, { type: "json" })) ?? {});
  }

  if (req.method === "PUT") {
    const pin = process.env.EDIT_PIN;
    if (!pin) return json({ error: "PIN non configurato su Netlify (variabile EDIT_PIN)" }, 503);
    if (req.headers.get("x-pin") !== pin) return json({ error: "PIN errato" }, 401);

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
