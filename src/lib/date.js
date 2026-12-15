// "15 Desember 2026" / "15 December 2026" / "27/06/2026" / "2026-06-27" -> "2026-12-15" (Postgres date)
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, mei: 5, may: 5, jun: 6, jul: 7, agu: 8, aug: 8, sep: 9, okt: 10, oct: 10, nov: 11, des: 12, dec: 12 };

export function toDbDate(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return null;
  const hit = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/)
    || s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/)
    || s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/)
    || s.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (!hit) return null;
  let y = 0, m = 0, d = 0;
  if (/^\d{4}$/.test(hit[1])) [y, m, d] = [+hit[1], +hit[2], +hit[3]];
  else if (/[A-Za-z]/.test(hit[1])) { [d, y] = [+hit[2], +hit[3]]; m = MONTHS[hit[1].slice(0, 3).toLowerCase()]; }
  else if (/[A-Za-z]/.test(hit[2])) { [d, y] = [+hit[1], +hit[3]]; m = MONTHS[hit[2].slice(0, 3).toLowerCase()]; }
  else [d, m, y] = [+hit[1], +hit[2], +hit[3]];
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  const p = (n) => String(n).padStart(2, '0');
  return `${y}-${p(m)}-${p(d)}`;
}
