
import { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import RingkasanGerai from "./components/RingkasanGerai";
import FormGerai from "./components/FormGerai";
import DaftarGerai from "./components/DaftarGerai";
import "./App.css";

const API_URL = "http://localhost:3000/gerai";

function App() {
  const [dataGerai, setDataGerai] = useState([]);
  const [formData, setFormData] = useState({
    nama: "",
    wilayah: "",
    ongkir: "",
  });

  const [dataAPI, setDataAPI] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [geraiError, setGeraiError] = useState("");
  const [loadingGerai, setLoadingGerai] = useState(true);

  const fetchGerai = useCallback(async () => {
    setLoadingGerai(true);
    setGeraiError("");

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Gagal mengambil data gerai");
      }

      const hasil = await response.json();
      setDataGerai(hasil);
    } catch (err) {
      setGeraiError("Data gerai gagal dimuat. Periksa koneksi backend.");
      console.error(err);
    } finally {
      setLoadingGerai(false);
    }
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama: formData.nama,
          wilayah: formData.wilayah,
          ongkir: Number(formData.ongkir),
          tersedia: true,
          alamat: "Alamat belum ditambahkan",
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menambahkan gerai");
      }

      setFormData({
        nama: "",
        wilayah: "",
        ongkir: "",
      });

      await fetchGerai();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleUpdate(id) {
    const ongkirBaru = window.prompt("Masukkan ongkir baru:");

    if (ongkirBaru === null) return;

    const ongkir = Number(ongkirBaru);

    if (!Number.isFinite(ongkir) || ongkir < 0) {
      alert("Ongkir harus berupa angka yang valid.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ongkir,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal mengubah data gerai");
      }

      await fetchGerai();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleDelete(id) {
    const yakin = window.confirm("Yakin ingin menghapus gerai ini?");

    if (!yakin) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Gagal menghapus data gerai");
      }

      await fetchGerai();
    } catch (err) {
      alert(err.message);
    }
  }

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      if (!response.ok) {
        throw new Error("Gagal mengambil data dari API");
      }

      const hasil = await response.json();
      setDataAPI(hasil.slice(0, 5));
    } catch (err) {
      setError("Data gagal dimuat. Silakan coba lagi.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGerai();
    fetchData();
  }, [fetchGerai, fetchData]);

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">DASHBOARD</p>
            <h2>Kelola Data Gerai</h2>
            <p>
              Kelola informasi gerai dan ongkos kirim
              dengan mudah.
            </p>
          </div>
        </div>

        <RingkasanGerai jumlahGerai={dataGerai.length} />

        <div className="content-grid">
          <FormGerai
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
          />

          <div>
            {loadingGerai && <p>Memuat data gerai...</p>}

            {geraiError && (
              <div>
                <p>{geraiError}</p>
                <button type="button" onClick={fetchGerai}>
                  Coba Lagi
                </button>
              </div>
            )}

            {!loadingGerai && !geraiError && (
              <DaftarGerai
                dataGerai={dataGerai}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            )}
          </div>
        </div>

        <section className="panel api-panel">
          <h2>Informasi Kuliner Tambahan</h2>
          <p className="panel-description">
            Informasi tambahan yang diambil dari sumber data API.
          </p>

          {loading && (
            <p className="api-message">Sedang memuat data...</p>
          )}

          {!loading && error && (
            <div className="api-error">
              <p>{error}</p>
              <button
                type="button"
                className="api-retry"
                onClick={fetchData}
              >
                Coba Lagi
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="api-list">
              {dataAPI.map((item) => (
                <article className="api-card" key={item.id}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 InfoDeliv - Informasi Layanan Delivery</p>
      </footer>
    </div>
  );
}

export default App;
