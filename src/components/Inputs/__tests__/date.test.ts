import { formatDate, getDayNumber, maskDate, parseDate } from '../date';

describe('maskDate', () => {
  it.each([
    ['', ''],
    ['29', '29'],
    ['291', '29/1'],
    ['29/1', '29/1'],
    ['29/', '29'],
    ['29122026', '29/12/2026'],
    ['29a12b2026999', '29/12/2026'],
  ])('masks "%s" as "%s"', (typed, masked) => {
    expect(maskDate(typed, 'DD/MM/YYYY')).toBe(masked);
  });

  it('follows the order of the format', () => {
    expect(maskDate('20261229', 'YYYY-MM-DD')).toBe('2026-12-29');
  });
});

describe('parseDate', () => {
  it.each([
    ['29/12/2026', 'DD/MM/YYYY'],
    ['12/29/2026', 'MM/DD/YYYY'],
    ['2026-12-29', 'YYYY-MM-DD'],
  ] as const)('reads %s as %s', (text, format) => {
    const date = parseDate(text, format)!;

    expect(date).toEqual(new Date(2026, 11, 29));
    expect(formatDate(date, format)).toBe(text);
  });

  it.each(['31/02/2026', '00/01/2026', '01/13/2026', '29/02/2027', '1/1/2026', ''])('rejects "%s"', (text) => {
    expect(parseDate(text, 'DD/MM/YYYY')).toBeNull();
  });

  it('keeps a year before 100', () => {
    expect(parseDate('01/01/0099', 'DD/MM/YYYY')!.getFullYear()).toBe(99);
  });

  it('orders dates by day', () => {
    expect(getDayNumber(new Date(2026, 0, 2, 23))).toBeGreaterThan(getDayNumber(new Date(2026, 0, 1)));
  });
});
