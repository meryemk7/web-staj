import { useState } from "react";
import { Link } from "react-router-dom";
import type { Dispatch, SetStateAction } from "react";
import type { Gorev } from "../types";
import { gorevGuncelle, gorevSil } from "../api";

interface Props {
  gorev: Gorev;
  setGorevler: Dispatch<SetStateAction<Gorev[]>>;
}

export default function GorevKarti({ gorev, setGorevler }: Props) {
  const [hata, setHata] = useState("");
  const bitti = gorev.status === "DONE";

  async function durumDegistir() {
    const yeniDurum = bitti ? "TODO" : "DONE";
    try {
      const guncel = await gorevGuncelle(gorev.id, { status: yeniDurum });
      setGorevler((onceki) => onceki.map((g) => (g.id === gorev.id ? guncel : g)));
      setHata("");
    } catch (e) {
      setHata(e instanceof Error ? e.message : "Güncellenemedi.");
    }
  }

  async function sil() {
    try {
      await gorevSil(gorev.id);
      setGorevler((onceki) => onceki.filter((g) => g.id !== gorev.id));
    } catch (e) {
      setHata(e instanceof Error ? e.message : "Silinemedi.");
    }
  }

  return (
    <li className="kart">
      <span style={{ textDecoration: bitti ? "line-through" : "none" }}>
        {bitti ? "✅ " : "⬜ "}
        <Link to={`/gorev/${gorev.id}`}>{gorev.title}</Link>
      </span>
      <button onClick={durumDegistir}>{bitti ? "Geri al" : "Tamamlandı"}</button>
      <button onClick={sil}>Sil</button>
      {hata && <p>{hata}</p>}
    </li>
  );
}