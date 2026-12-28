// Jest has no native animation driver, so run animations in JavaScript to let tests read their values.
jest.mock('react-native/src/private/animated/NativeAnimatedHelper', () => {
  const actual = jest.requireActual('react-native/src/private/animated/NativeAnimatedHelper').default;
  return { __esModule: true, default: { ...actual, shouldUseNativeDriver: () => false } };
});
