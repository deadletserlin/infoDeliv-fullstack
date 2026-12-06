import { describe, it, expect } from "vitest";
import {
  validateGerai,
  filterGerai,
  formatRupiah,
} from "../geraiUtils";

describe("validateGerai", () => {
  it("menerima data gerai yang valid", () => {
    const data = {
      nama: "Warung Sugema",
      wilayah: "Bandung",
      ongkir: 5000,
    };

    expect(validateGerai(data)).toBe(true);
  });

  it("menolak nama gerai yang kosong", () => {
    const data = {
      nama: "",
      wilayah: "Bandung",
      ongkir: 5000,
    };

    expect(validateGerai(data)).toBe(false);
  });

  it("menolak ongkir negatif", () => {
    const data = {
      nama: "Warung Sugema",
      wilayah: "Bandung",
      ongkir: -1000,
    };

    expect(validateGerai(data)).toBe(false);
  });
});

describe("filterGerai", () => {
  const data = [
    { nama: "Warung A", wilayah: "Bandung" },
    { nama: "Warung B", wilayah: "Jakarta" },
    { nama: "Warung C", wilayah: "Bandung Timur" },
  ];

  it("menampilkan gerai sesuai wilayah", () => {
    expect(filterGerai(data, "Bandung")).toHaveLength(2);
  });

  it("menghasilkan array kosong jika wilayah tidak ditemukan", () => {
    expect(filterGerai(data, "Surabaya")).toHaveLength(0);
  });

  it("menampilkan semua data jika pencarian kosong", () => {
    expect(filterGerai(data, "")).toHaveLength(3);
  });
});

describe("formatRupiah", () => {
  it("mengubah angka menjadi format Rupiah", () => {
    expect(formatRupiah(5000)).toBe("Rp5.000");
  });

  it("menampilkan angka nol sebagai Rupiah", () => {
    expect(formatRupiah(0)).toBe("Rp0");
  });

  it("menolak nilai yang tidak valid", () => {
    expect(formatRupiah("abc")).toBe("—");
  });
});
