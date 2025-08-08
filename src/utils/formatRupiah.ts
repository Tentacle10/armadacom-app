export function formatRupiah(number: string | number | bigint) {
  const value = typeof number === "string" ? Number(number) : number;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0, // Menghilangkan desimal
    maximumFractionDigits: 0,
  }).format(value);
}
