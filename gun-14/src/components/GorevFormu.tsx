import { useState, type Dispatch, type SetStateAction, type SubmitEvent } from "react";
import type { Gorev } from "../types";
import { gorevEkle } from '../api';
import { BASLIK_EN_AZ, BASLIK_EN_FAZLA } from "../sabitler";

interface Props {
  setGorevler: Dispatch<SetStateAction<Gorev[]>>;
}

export default function GorevFormu({ setGorevler }: Props) {
  const [baslik, setBaslik] = useState("");
  const [hata, setHata] = useState("");

  async function gonder(olay: SubmitEvent<HTMLFormElement>) {
    olay.preventDefault();
    if (baslik.trim().length < BASLIK_EN_AZ) return;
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
          minLength={BASLIK_EN_AZ}
          maxLength={BASLIK_EN_FAZLA}
        />
      </label>
      <button type="submit">Görevi Kaydet</button>
      {hata && <p>{hata}</p>}
    </form>
  );
}