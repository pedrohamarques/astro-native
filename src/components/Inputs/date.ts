/** Order of the day, month and year in a `DateInput`. */
export type DateFormat = 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD';

const DIGITS = 8;

function getSeparator(format: DateFormat) {
  return format.includes('/') ? '/' : '-';
}

/** Keeps the digits of a typed date, and puts the separators of the format between them. */
export function maskDate(text: string, format: DateFormat) {
  const digits = text.replace(/\D/g, '').slice(0, DIGITS);
  const separator = getSeparator(format);
  let start = 0;

  // A separator only appears with the digit after it, so that it can be erased.
  return format
    .split(separator)
    .map((part) => digits.slice(start, (start += part.length)))
    .filter(Boolean)
    .join(separator);
}

export function isCompleteDate(text: string) {
  return text.replace(/\D/g, '').length === DIGITS;
}

/** Orders dates by day, whatever their time of day. */
export function getDayNumber(date: Date) {
  return date.getFullYear() * 10000 + date.getMonth() * 100 + date.getDate();
}

/** Reads a masked date, at the start of the day in local time. Returns `null` for a day that does not exist. */
export function parseDate(text: string, format: DateFormat) {
  if (text.length !== format.length) return null;

  const read = (token: string) => Number(text.substr(format.indexOf(token), token.length));
  const [year, month, day] = [read('YYYY'), read('MM') - 1, read('DD')];
  const date = new Date(2000, 0, 1);
  // Unlike the constructor, this does not read years before 100 as years after 1900.
  date.setFullYear(year, month, day);

  return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day ? date : null;
}

export function formatDate(date: Date, format: DateFormat) {
  return format
    .replace('YYYY', String(date.getFullYear()).padStart(4, '0'))
    .replace('MM', String(date.getMonth() + 1).padStart(2, '0'))
    .replace('DD', String(date.getDate()).padStart(2, '0'));
}
