const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const pkg = require('../package.json');

const root = path.resolve(__dirname, '..');
const config = getDefaultConfig(__dirname);

// Use the library's source, so changes show up without a build.
config.watchFolders = [root];
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === pkg.name) {
    return { type: 'sourceFile', filePath: path.join(root, 'src', 'index.ts') };
  }
  if (moduleName === `${pkg.name}/icons`) {
    return { type: 'sourceFile', filePath: path.join(root, 'src', 'icons', 'index.ts') };
  }
  if (moduleName.startsWith(`${pkg.name}/icons/`)) {
    const name = moduleName.slice(`${pkg.name}/icons/`.length);
    return { type: 'sourceFile', filePath: path.join(root, 'src', 'icons', `${name}.tsx`) };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
