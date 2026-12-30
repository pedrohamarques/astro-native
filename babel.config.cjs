const path = require('path');

const source = path.join(__dirname, 'src');

// Not by prefix: on Windows, the two paths can disagree on the case of the drive letter.
function isLibraryFile(filename) {
  const file = path.relative(source, filename);

  return !file.startsWith('..') && !path.isAbsolute(file) && !/(^|[\\/])(__tests__|stories)[\\/]/.test(file);
}

module.exports = (api) => {
  // `bob build` compiles what is published, and Jest runs the tests.
  const build = api.caller((caller) => caller?.name === 'react-native-builder-bob');
  // Coverage counts the branches that the compiler adds for its cache, so it is measured without it.
  const compile = api.cache.using(() => process.env.REACT_COMPILER !== 'off');

  return {
    presets: [build ? 'react-native-builder-bob/babel-preset' : 'module:@react-native/babel-preset'],
    // Both apply the React Compiler, so the tests run the components as they are published. It memoizes them, and
    // `target` makes it use the runtime that React 19 includes.
    plugins: compile ? [['babel-plugin-react-compiler', { target: '19', sources: isLibraryFile }]] : [],
  };
};
