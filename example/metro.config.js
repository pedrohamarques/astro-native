const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const pkg = require('../package.json');

const root = path.resolve(__dirname, '..');
const config = getDefaultConfig(__dirname);

// Use the library's source, so changes show up without a build. With `ASTRO_NATIVE_BUILT`, use what `npm run build`
// compiles and npm publishes, as the native smoke test does.
const library = process.env.ASTRO_NATIVE_BUILT ? ['dist', 'module'] : ['src'];
const extension = process.env.ASTRO_NATIVE_BUILT ? { index: 'js', icon: 'js' } : { index: 'ts', icon: 'tsx' };

config.watchFolders = [root];
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === pkg.name) {
    return { type: 'sourceFile', filePath: path.join(root, ...library, `index.${extension.index}`) };
  }
  if (moduleName === `${pkg.name}/icons`) {
    return { type: 'sourceFile', filePath: path.join(root, ...library, 'icons', `index.${extension.index}`) };
  }
  if (moduleName.startsWith(`${pkg.name}/icons/`)) {
    const name = moduleName.slice(`${pkg.name}/icons/`.length);
    return { type: 'sourceFile', filePath: path.join(root, ...library, 'icons', `${name}.${extension.icon}`) };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
