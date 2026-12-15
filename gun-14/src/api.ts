import type { Gorev, GorevDurumu } from "./types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000/gorevler";
const API_KEY = import.meta.env.VITE_API_KEY ?? "";

async function hataMesajiOku(cevap: Response): Promise<string> {
  try {
    const govde = await cevap.json();
    return Array.isArray(govde.message) ? govde.message.join(", ") : govde.message;
  } catch {
    return "Durum kodu: " + cevap.status;
  }
}

export async function gorevleriGetir(): Promise<Gorev[]> {
  const cevap = await fetch(API_URL);

  if (!cevap.ok) {
    throw new Error(await hataMesajiOku(cevap));
  }

  return await cevap.json();
}

export async function gorevEkle(title: string): Promise<Gorev> {
  const cevap = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": API_KEY },
    body: JSON.stringify({ title }),
  });

  if (!cevap.ok) {
    throw new Error(await hataMesajiOku(cevap));
  }

  return await cevap.json();
}
export async function gorevGuncelle(
  id: number,
  veri: { title?: string; status?: GorevDurumu }
): Promise<Gorev> {
  const cevap = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", "x-api-key": API_KEY },
    body: JSON.stringify(veri),
  });

  if (!cevap.ok) {
    throw new Error(await hataMesajiOku(cevap));
  }

  return await cevap.json();
}

export async function gorevSil(id: number): Promise<void> {
  const cevap = await fetch(`${API_URL}/${id}`, {
  method: "DELETE",
  headers: { "x-api-key": API_KEY },
});

  if (!cevap.ok) {
    throw new Error(await hataMesajiOku(cevap));
  }
}