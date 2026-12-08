import { useState, type Dispatch, type SetStateAction, type SubmitEvent } from "react";
import type { Gorev } from "../types";
import { gorevEkle } from '../api';

interface Props {
  setGorevler: Dispatch<SetStateAction<Gorev[]>>;
}

export default function GorevFormu({ setGorevler }: Props) {
  const [baslik, setBaslik] = useState("");
  const [hata, setHata] = useState("");

  async function gonder(olay: SubmitEvent<HTMLFormElement>) {
    olay.preventDefault();
    if (baslik.trim().length < 3) return;
    try {
      const yeni = await gorevEkle(baslik.trim());
      setGorevler((onceki) => [...onceki, yeni]);
      setBaslik("");
      setHata("");
    } catch (e) {
      setHata(e instanceof Error ? e.message: "Görev eklenmedi.");
    }
  }

  return (
    <form className="form" onSubmit={gonder}>
      <label>
        Görev Başlığı:
        <input
          value={baslik}
          onChange={(e) => setBaslik(e.target.value)}
          required
          minLength={3}
          maxLength={80}
        />
      </label>
      <button type="submit">Görevi Kaydet</button>
      {hata && <p>{hata}</p>}
    </form>
  );
}