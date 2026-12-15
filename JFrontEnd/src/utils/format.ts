// Formats locaux (Cameroun) : montants en FCFA, dates jj/mm/aaaa.

const NBSP = ' ';

/** 150000 -> "150 000 FCFA" (espaces insécables). Renvoie `fallback` si vide. */
export const formatFCFA = (
  value: string | number | null | undefined,
  fallback = 'À négocier',
): string => {
  if (value === null || value === undefined || value === '') return fallback;
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  const grouped = Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return `${grouped}${NBSP}FCFA`;
};

/** "2026-12-15T…" -> "15/12/2026". Renvoie `fallback` si la date est invalide. */
export const formatDate = (
  value: string | Date | null | undefined,
  fallback = '—',
): string => {
  if (!value) return fallback;
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return fallback;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
};

/** Libellés français pour les statuts renvoyés par l'API. */
export const statusLabel = (status?: string): string => {
  switch (status) {
    case 'accepted':
      return 'Validée';
    case 'pending':
      return 'En attente';
    case 'rejected':
      return 'Refusée';
    default:
      return status ?? '';
  }
};
