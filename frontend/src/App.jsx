
import { useState, useEffect, useCallback, useMemo } from "react";
import Header from "./components/Header";
import RingkasanGerai from "./components/RingkasanGerai";
import FormGerai from "./components/FormGerai";
import DaftarGerai from "./components/DaftarGerai";
import { validateGerai } from "./utils/geraiUtils";
import "./App.css";

const API_URL = "http://localhost:3000/gerai";
const AUTH_URL = "http://localhost:3000/auth";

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

  // State pencarian gerai
  const [searchKeyword, setSearchKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(
    sessionStorage.getItem("accessToken") || ""
  );
  const [userProfile, setUserProfile] = useState(null);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Mengambil data gerai dari backend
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
      setGeraiError(
        "Data gerai gagal dimuat. Periksa koneksi backend."
      );
      console.error(err);
    } finally {
      setLoadingGerai(false);
    }
  }, []);

  // Mengatur perubahan input form
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  // Menambahkan data gerai
  async function handleSubmit(event) {
    event.preventDefault();

    if (!validateGerai(formData)) {
      alert(
        "Data gerai tidak valid. Nama dan wilayah minimal 3 karakter, serta ongkir harus berupa angka minimal 0."
      );
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama: formData.nama.trim(),
          wilayah: formData.wilayah.trim(),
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

  // Mengubah ongkir gerai
  async function handleUpdate(id) {
    const ongkirBaru = window.prompt("Masukkan ongkir baru:");

    if (ongkirBaru === null) return;

    const ongkir = Number(ongkirBaru);

    if (
      ongkirBaru.trim() === "" ||
      !Number.isFinite(ongkir) ||
      ongkir < 0
    ) {
      alert("Ongkir harus berupa angka yang valid.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ongkir }),
      });

      if (!response.ok) {
        throw new Error("Gagal mengubah data gerai");
      }

      await fetchGerai();
    } catch (err) {
      alert(err.message);
    }
  }

  // Menghapus gerai
  async function handleDelete(id) {
    const yakin = window.confirm(
      "Yakin ingin menghapus gerai ini?"
    );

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

  // Login pengguna
  async function handleLogin(event) {
    event.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    try {
      const response = await fetch(`${AUTH_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const hasil = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(hasil.message)
            ? hasil.message.join(", ")
            : hasil.message || "Login gagal"
        );
      }

      sessionStorage.setItem(
        "accessToken",
        hasil.accessToken
      );

      setToken(hasil.accessToken);
      setEmail("");
      setPassword("");
      setUserProfile(null);
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setAuthLoading(false);
    }
  }

  // Mengakses profil privat
  async function fetchProfile() {
    setAuthError("");

    try {
      const response = await fetch(`${AUTH_URL}/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const hasil = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          handleLogout();
        }

        throw new Error(hasil.message || "Akses ditolak");
      }

      setUserProfile(hasil.user);
    } catch (err) {
      setUserProfile(null);
      setAuthError(err.message);
    }
  }

  // Logout pengguna
  function handleLogout() {
    sessionStorage.removeItem("accessToken");
    setToken("");
    setUserProfile(null);
    setAuthError("");
  }

  // Mengambil data API tambahan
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

  // Mengambil data ketika pengguna sudah login
  useEffect(() => {
    if (token) {
      fetchGerai();
      fetchData();
    }
  }, [token, fetchGerai, fetchData]);

  // Debounce pencarian selama 400 ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(searchKeyword);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchKeyword]);

  // Memfilter data menggunakan useMemo
  const filteredGerai = useMemo(() => {
    const keyword = debouncedKeyword.trim().toLowerCase();

    if (!keyword) {
      return dataGerai;
    }

    return dataGerai.filter((gerai) =>
      gerai.wilayah.toLowerCase().includes(keyword)
    );
  }, [dataGerai, debouncedKeyword]);

  return (
    <div className="app">
      <Header />

      {!token ? (
        <main className="login-page">
          <section className="panel auth-panel">
            <h2>Login InfoDeliv</h2>
            <p>Silakan login untuk mengakses dashboard.</p>

            <form onSubmit={handleLogin}>
              <div>
                <label htmlFor="login-email">Email</label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan email"
                  required
                />
              </div>

              <div>
                <label htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password"
                  required
                />
              </div>

              {authError && (
                <p className="auth-error">{authError}</p>
              )}

              <button type="submit" disabled={authLoading}>
                {authLoading ? "Memproses..." : "Login"}
              </button>
            </form>
          </section>
        </main>
      ) : (
        <main className="main-content">
          <section className="panel profile-panel">
            <div>
              <h2>Autentikasi Pengguna</h2>
              <p>Status: Sudah login</p>

              {userProfile && (
                <div>
                  <p>Email: {userProfile.email}</p>
                  <p>ID: {userProfile.sub}</p>
                </div>
              )}

              {authError && (
                <p className="auth-error">{authError}</p>
              )}
            </div>

            <div className="profile-actions">
              <button type="button" onClick={fetchProfile}>
                Akses Profil Privat
              </button>

              <button type="button" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </section>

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
              {loadingGerai && (
                <p>Memuat data gerai...</p>
              )}

              {geraiError && (
                <div>
                  <p>{geraiError}</p>
                  <button
                    type="button"
                    onClick={fetchGerai}
                  >
                    Coba Lagi
                  </button>
                </div>
              )}

              {!loadingGerai && !geraiError && (
                <>
                  <div className="search-gerai">
                    <label htmlFor="search-gerai">
                      Cari Gerai Berdasarkan Wilayah
                    </label>

                    <input
                      id="search-gerai"
                      type="search"
                      placeholder="Contoh: Bandung"
                      value={searchKeyword}
                      onChange={(e) =>
                        setSearchKeyword(e.target.value)
                      }
                    />
                  </div>

                  <DaftarGerai
                    dataGerai={filteredGerai}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                  />

                  {filteredGerai.length === 0 && (
                    <p className="search-empty">
                      Tidak ada gerai yang sesuai dengan pencarian.
                    </p>
                  )}
                </>
              )}
            </div>
          </div>

          <section className="panel api-panel">
            <h2>Informasi Kuliner Tambahan</h2>
            <p className="panel-description">
              Informasi tambahan yang diambil dari sumber data API.
            </p>

            {loading && <p>Sedang memuat data...</p>}

            {!loading && error && (
              <div className="api-error">
                <p>{error}</p>
                <button type="button" onClick={fetchData}>
                  Coba Lagi
                </button>
              </div>
            )}

            {!loading && !error && (
              <div className="api-list">
                {dataAPI.map((item) => (
                  <article
                    className="api-card"
                    key={item.id}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>
      )}

      <footer className="footer">
        <p>
          © 2026 InfoDeliv - Informasi Layanan Delivery
        </p>
      </footer>
    </div>
  );
}

export default App;
