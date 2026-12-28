import { configure } from '@testing-library/react-native';

// Jest has no native animation driver, so run animations in JavaScript to let tests read their values.
jest.mock('react-native/src/private/animated/NativeAnimatedHelper', () => {
  const actual = jest.requireActual('react-native/src/private/animated/NativeAnimatedHelper').default;
  return { __esModule: true, default: { ...actual, shouldUseNativeDriver: () => false } };
});

// Components hide decorative parts, such as the visual input label, from screen readers. Tests still inspect them.
// Accessibility tests check roles and names, which hidden elements do not add to.
configure({ defaultIncludeHiddenElements: true });
