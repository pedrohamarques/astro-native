// Points the development dependencies at one React Native release, for the CI version matrix.
// Usage: node scripts/use-react-native.mjs 0.85, then delete package-lock.json and run npm install.
import { readFileSync, writeFileSync } from 'node:fs';

const releases = {
  // The oldest supported release, with the oldest supported native dependencies.
  0.85: {
    'react-native': '0.85.3',
    react: '19.2.3',
    'react-dom': '19.2.3',
    '@types/react': '~19.2.0',
    '@types/react-dom': '~19.2.0',
    'react-native-svg': '15.15.4',
    '@react-native-community/slider': '5.2.0',
  },
  0.89: {
    'react-native': '0.89.1',
    react: '^19.3.0',
    'react-dom': '^19.3.0',
    '@types/react': '~19.3.0',
    '@types/react-dom': '~19.3.0',
  },
};

const version = process.argv[2];
const release = releases[version];
if (!release) {
  console.error(`Unknown release "${version}". Expected one of: ${Object.keys(releases).join(', ')}`);
  process.exit(1);
}

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
// The example app is tied to one Expo SDK, so leave it out.
delete pkg.workspaces;
Object.assign(pkg.devDependencies, release, {
  '@react-native/babel-preset': release['react-native'],
  '@react-native/jest-preset': release['react-native'],
});
writeFileSync('package.json', `${JSON.stringify(pkg, null, 2)}\n`);
