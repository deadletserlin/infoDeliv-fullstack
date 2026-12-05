
function KartuGerai({ gerai, onUpdate, onDelete }) {
  return (
    <article className="gerai-card">
      <div className="gerai-card-top">
        <span className="gerai-icon">🏪</span>
        <span className="gerai-status">
          {gerai.tersedia ? "Aktif" : "Tidak Aktif"}
        </span>
      </div>

      <h3>{gerai.nama}</h3>

      <p className="gerai-region">
        📍 {gerai.wilayah}
      </p>

      <div className="gerai-fee">
        <span>Ongkos kirim</span>
        <strong>
          Rp{Number(gerai.ongkir).toLocaleString("id-ID")}
        </strong>
      </div>

      <div className="gerai-actions">
        <button
          type="button"
          onClick={() => onUpdate(gerai.id)}
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(gerai.id)}
        >
          Hapus
        </button>
      </div>
    </article>
  );
}

export default KartuGerai;
