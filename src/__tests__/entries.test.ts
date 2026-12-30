/* eslint-disable @typescript-eslint/no-require-imports -- each test loads modules afresh */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const folder = join(__dirname, '../entries');
const entries = readdirSync(folder).map((file) => file.replace('.ts', ''));

afterEach(() => jest.dontMock('@react-native-community/slider'));

describe('entry points', () => {
  it('cover everything that the root entry exports', () => {
    jest.isolateModules(() => {
      const root = require('..');
      const found = Object.assign({}, ...entries.map((entry) => require(`../entries/${entry}`)));

      expect(Object.keys(found).sort()).toEqual(Object.keys(root).sort());
      for (const name of Object.keys(root)) expect(found[name]).toBe(root[name]);
    });
  });

  it.each(entries.filter((entry) => entry !== 'Slider'))('%s does not load the native slider', (entry) => {
    jest.isolateModules(() => {
      jest.doMock('@react-native-community/slider', () => {
        throw new Error('The slider was loaded.');
      });

      expect(() => require(`../entries/${entry}`)).not.toThrow();
    });
  });
});
