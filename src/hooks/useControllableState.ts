import { useState } from 'react';

/**
 * Holds the value of a component that works both controlled (`value`) and uncontrolled (`defaultValue`).
 * The setter only changes the internal value; callers report the change from their event handlers.
 */
export default function useControllableState<T>(value: T | undefined, defaultValue: T) {
  const [internalValue, setInternalValue] = useState(defaultValue);

  return [value === undefined ? internalValue : value, setInternalValue] as const;
}
