// Date-of-birth helpers. Kept out of the component so the parsing rules can be
// tested on their own: a birth date that silently becomes 31/02 would be worse
// than one that refuses to be typed.

export const MIN_AGE = 10;
const MIN_YEAR = 1900;

/** Digits only, re-slash as you type: 12032014 -> 12/03/2014. */
export function maskDmy(text: string): string {
  const digits = text.replace(/\D/g, "").slice(0, 8);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)].filter(Boolean);
  return parts.join("/");
}

/** Strict DD/MM/YYYY -> Date, or null. Rejects 31/02, years in the future, < 1900. */
export function parseDmy(text: string, today: Date = new Date()): Date | null {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text.trim());
  if (!m) return null;
  const day = Number(m[1]);
  const month = Number(m[2]);
  const year = Number(m[3]);
  if (year < MIN_YEAR || year > today.getFullYear()) return null;
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const date = new Date(year, month - 1, day);
  // The Date object rolls 31/02 into March, so compare it back.
  if (date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year) return null;
  if (date.getTime() > today.getTime()) return null;
  return date;
}

export function formatDmy(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

/** YYYY-MM-DD, the shape a database and an <input type="date"> both understand. */
export function isoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Whole years old on `today`. */
export function ageOn(dob: Date, today: Date = new Date()): number {
  let age = today.getFullYear() - dob.getFullYear();
  const hadBirthday =
    today.getMonth() > dob.getMonth() ||
    (today.getMonth() === dob.getMonth() && today.getDate() >= dob.getDate());
  if (!hadBirthday) age -= 1;
  return age;
}
