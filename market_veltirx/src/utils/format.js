export const STUDIO_URL = (
  import.meta.env.VITE_STUDIO_URL || 'http://localhost:5173'
).replace(/\/+$/, '');

export function formatRupiah(amount) {
  const numeric = Number(amount) || 0;
  if (numeric <= 0) return 'Gratis';
  return `Rp ${new Intl.NumberFormat('id-ID').format(numeric)}`;
}

export function formatDateId(dateInput) {
  if (!dateInput) return '-';
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return String(dateInput);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
