import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import type { Gorev } from "./types";
import { gorevleriGetir } from "./api";
import ListeSayfasi from "./pages/ListeSayfasi";
import DetaySayfasi from "./pages/DetaySayfasi";
import BulunamadiSayfasi from "./pages/BulunamadiSayfasi";

export default function App() {
  const [gorevler, setGorevler] = useState<Gorev[]>([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState("");

  useEffect(() => {
    async function yukle() {
      try {
        setGorevler(await gorevleriGetir());
      } catch {
        setHata("Görevler yüklenemedi. Sunucunun açık olduğundan emin ol.");
      } finally {
        setYukleniyor(false);
      }
    }
    yukle();
  }, []);

  return (
    <main>
      <h1>Görevlerim</h1>
      {yukleniyor && <p>Yükleniyor...</p>}
      {hata && <p>{hata}</p>}
      {!yukleniyor && ( <Routes>
        <Route
          path="/"
          element={<ListeSayfasi gorevler={gorevler} setGorevler={setGorevler} />}
        />
        <Route path="/gorev/:id" element={<DetaySayfasi gorevler={gorevler} />} />
        <Route path="*" element={<BulunamadiSayfasi />} />
      </Routes> )}
    </main>
  );
}