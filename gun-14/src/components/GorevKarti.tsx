import { useState } from "react";
import { Link } from "react-router-dom";
import type { Dispatch, SetStateAction } from "react";
import type { Gorev } from "../types";
import { gorevGuncelle, gorevSil } from "../api";
import { BASLIK_EN_AZ, BASLIK_EN_FAZLA } from "../sabitler";

interface Props {
  gorev: Gorev;
  setGorevler: Dispatch<SetStateAction<Gorev[]>>;
}

export default function GorevKarti({ gorev, setGorevler }: Props) {
  const [hata, setHata] = useState("");
  const [duzenleniyor, setDuzenleniyor] = useState(false);
  const [yeniBaslik, setYeniBaslik] = useState(gorev.title);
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

  async function kaydet() {
    const temizBaslik = yeniBaslik.trim();
    if (temizBaslik.length < BASLIK_EN_AZ) {
      setHata(`Başlık en az ${BASLIK_EN_AZ} karakter olmalı.`);
      return;
    }
    try {
      const guncel = await gorevGuncelle(gorev.id, { title: temizBaslik });
      setGorevler((onceki) => onceki.map((g) => (g.id === gorev.id ? guncel : g)));
      setHata("");
      setDuzenleniyor(false);
    } catch (e) {
      setHata(e instanceof Error ? e.message : "Güncellenemedi.");
    }
  }

  function  vazgec() {
    setYeniBaslik(gorev.title);
    setHata("");
    setDuzenleniyor(false);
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
      {duzenleniyor ? (
        <>
          <input
            value={yeniBaslik}
            onChange={(e) => setYeniBaslik(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") kaydet();
              if (e.key === "Escape") vazgec();
            }}
            maxLength={BASLIK_EN_FAZLA}
          />
          <button onClick={kaydet}>Kaydet</button>
          <button onClick={vazgec}>Vazgeç</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: bitti ? "line-through" : "none" }}>
            {bitti ? "✅ " : "⬜ "}
            <Link to={`/gorev/${gorev.id}`}>{gorev.title}</Link>
          </span>
          <button onClick={durumDegistir}>{bitti ? "Geri al" : "Tamamlandı"}</button>
          <button onClick={() => setDuzenleniyor(true)}>Düzenle</button>
          <button onClick={sil}>Sil</button>
        </>
      )}
      {hata && <p>{hata}</p>}
    </li>
  );
}