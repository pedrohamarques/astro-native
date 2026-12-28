import type { StorybookConfig } from '@storybook/react-native-web-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.tsx'],
  staticDirs: [{ from: '../example/assets/fonts', to: '/fonts' }],
  framework: '@storybook/react-native-web-vite',
  core: { disableTelemetry: true },
  // react-native-svg imports a registry that React Native 0.88 no longer installs.
  viteFinal: (viteConfig) => ({
    ...viteConfig,
    // Read the slider's CommonJS default export the way Metro does.
    legacy: { ...viteConfig.legacy, inconsistentCjsInterop: true },
    resolve: {
      ...viteConfig.resolve,
      alias: {
        ...viteConfig.resolve?.alias,
        '@react-native/assets-registry/registry': 'react-native-web/dist/modules/AssetRegistry',
      },
    },
  }),
};

export default config;
