import { useState, type Dispatch, type SetStateAction } from "react";
import type { Gorev, Durum } from "../types";
import GorevFormu from "../components/GorevFormu";
import GorevFiltresi from "../components/GorevFiltresi";
import GorevListesi from "../components/GorevListesi";

interface Props {
  gorevler: Gorev[];
  setGorevler: Dispatch<SetStateAction<Gorev[]>>;
}

export default function ListeSayfasi({ gorevler, setGorevler }: Props) {
  const [arama, setArama] = useState("");
  const [durum, setDurum] = useState<Durum>("tumu");

  const aranan = arama.trim().toLocaleLowerCase("tr");
  const gosterilecekler = gorevler.filter((g) => {
    const aramayaUyuyor = g.title.toLocaleLowerCase("tr").includes(aranan);
    const durumaUyuyor =
      durum === "bekleyen"
        ? g.status !== "DONE"
        : durum === "tamamlanan"
          ? g.status === "DONE"
          : true;
    return aramayaUyuyor && durumaUyuyor;
  });

  const bekleyenSayisi = gorevler.filter((g) => g.status !== "DONE").length;

  return (
    <>
        <GorevFormu setGorevler={setGorevler} />
      <p>Bekleyen görev sayısı: {bekleyenSayisi}</p>
      <GorevFiltresi arama={arama} setArama={setArama} durum={durum} setDurum={setDurum} />
      <GorevListesi gorevler={gosterilecekler} setGorevler={setGorevler} />
    </>
  );
}