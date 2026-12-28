import { getFontSize, getTextStyle } from '../sizes';

describe('sizes', () => {
  it('getFontSize', () => {
    expect(getFontSize('very-small')).toBe(12);
    expect(getFontSize('small')).toBe(14);
    expect(getFontSize('medium')).toBe(16);
    expect(getFontSize('large')).toBe(24);
  });

  it('getTextStyle returns the strong styles when asked', () => {
    expect(getTextStyle('medium').fontFamily).toBe('Poppins-Regular');
    expect(getTextStyle('medium', { strong: true }).fontFamily).toBe('Poppins-SemiBold');
  });
});
