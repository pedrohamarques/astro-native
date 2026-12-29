import { ComponentRef, Ref, RefObject, useImperativeHandle } from 'react';
import type { TextInput } from 'react-native';

/**
 * Gives `ref` the text input itself, with a `clear` that also tells the component the text is gone. React Native's
 * own `clear` calls no event.
 */
export default function useInputHandle(
  ref: Ref<ComponentRef<typeof TextInput>> | undefined,
  inputRef: RefObject<ComponentRef<typeof TextInput> | null>,
  onClear: () => void
) {
  useImperativeHandle(
    ref,
    () => {
      const input = inputRef.current!;
      const clear = input.clear.bind(input);
      input.clear = () => {
        clear();
        onClear();
      };

      return input;
    },
    // `onClear` only sets state, so the first one is enough.
    []
  );
}
