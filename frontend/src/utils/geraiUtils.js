
export function validateGerai(data) {
    return (
        typeof data.nama === "string" &&
        data.nama.trim().length >= 3 &&
        typeof data.wilayah === "string" &&
        data.wilayah.trim().length >= 3 &&
        Number.isFinite(Number(data.ongkir)) &&
        Number(data.ongkir) >= 0 &&
        String(data.ongkir).trim() !== ""
    );
}

export function filterGerai(dataGerai, keyword) {
    if (!Array.isArray(dataGerai)) return [];

    const pencarian = String(keyword || "").trim().toLowerCase();

    if (!pencarian) return dataGerai;

    return dataGerai.filter((gerai) =>
        gerai.wilayah.toLowerCase().includes(pencarian)
    );
}

export function formatRupiah(angka) {
    if (angka === null || angka === undefined || angka === "") {
        return "—";
    }

    const nilai = Number(angka);

    if (!Number.isFinite(nilai) || nilai < 0) {
        return "—";
    }

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    })
        .format(nilai)
        .replace(/\s/g, "");
}
