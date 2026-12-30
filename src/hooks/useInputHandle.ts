import { ComponentRef, Ref, RefObject, useImperativeHandle } from 'react';
import type { TextInput } from 'react-native';

// The `clear` of React Native, kept so that a new `ref` does not wrap the previous wrapper.
const nativeClears = new WeakMap<object, () => void>();

/**
 * Gives `ref` the text input itself, with a `clear` that also tells the component the text is gone. React Native's
 * own `clear` calls no event.
 */
export default function useInputHandle(
  ref: Ref<ComponentRef<typeof TextInput>> | undefined,
  inputRef: RefObject<ComponentRef<typeof TextInput> | null>,
  /** Has to be stable */
  onClear: () => void
) {
  useImperativeHandle(ref, () => {
    const input = inputRef.current!;
    const clear = nativeClears.get(input) ?? input.clear.bind(input);
    nativeClears.set(input, clear);
    input.clear = () => {
      clear();
      onClear();
    };

    return input;
  }, [inputRef, onClear]);
}
