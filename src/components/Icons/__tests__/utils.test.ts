import { colors } from '@pedrohalmeida/astro-tokens/native';

import { getFill } from '../utils';

describe('Icons/Utils', () => {
  describe('getFill', () => {
    it('when gradient is valid', () => {
      expect(getFill({ gradient: 'sombrero', color: colors.blue600, id: 'ID' })).toEqual('url(#ID)');
    });
    it('when gradient is not valid', () => {
      expect(getFill({ gradient: undefined, color: colors.blue600, id: 'ID' })).toEqual(colors.blue600);
    });
  });
});
