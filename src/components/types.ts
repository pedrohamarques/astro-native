import type { Insets } from 'react-native';

export type HitSlop = null | Insets | number;

/** The numeric steps of a token scale, whose types declare their keys as strings. */
export type TokenStep<Key> = Key extends `${infer Step extends number}` ? Step : never;
