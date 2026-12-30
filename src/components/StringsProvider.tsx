import React, { createContext, ReactNode, useContext } from 'react';

const english = {
  /** Button that reveals the password of a `TextInput` */
  showPassword: 'Show password',
  /** Button that hides the password of a `TextInput` */
  hidePassword: 'Hide password',
  /** Button that clears a `SearchInput` */
  clearSearch: 'Clear search',
  /** Increment button of a `ControlInput` */
  increase: 'Increase',
  /** Decrement button of a `ControlInput` */
  decrease: 'Decrease',
  /** Error of a `DateInput` */
  invalidDate: 'Enter a valid date',
  /** Close button of a `Modal`, `BottomSheet` or `Select` */
  close: 'Close',
  /** Close button of a `Banner` or toast */
  dismiss: 'Dismiss',
  /** Button of an `AlertDialog` that gives up the action */
  cancel: 'Cancel',
  /** Shown by a `Combobox` when nothing matches */
  noResults: 'No results',
  /** Name of a `Spinner` */
  loading: 'Loading',
  /** Name of a `ProgressBar` without a label */
  progress: 'Progress',
  /** Back button of a `Header` */
  back: 'Back',
};

/** The texts that the components write themselves. */
export type Strings = Record<keyof typeof english, string>;

const StringsContext = createContext<Strings>(english);

export interface StringsProviderProps {
  children: ReactNode;
  /** Translations. The ones left out keep the text of the provider around this one, or else the English. */
  strings: Partial<Strings>;
}

/**
 * Translates the texts that the components write themselves. A label prop of a component takes priority. Put it around
 * the `ToastProvider` too, so that it reaches the toasts.
 */
export function StringsProvider({ children, strings }: StringsProviderProps) {
  const parent = useContext(StringsContext);

  return <StringsContext.Provider value={{ ...parent, ...strings }}>{children}</StringsContext.Provider>;
}

export function useStrings(): Strings {
  return useContext(StringsContext);
}
