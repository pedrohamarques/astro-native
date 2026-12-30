import React, { ComponentRef, ComponentType, Ref, useId, useImperativeHandle, useState } from 'react';
import { Platform, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import type { GestureResponderEvent, PressableProps, StyleProp, TextInputKeyPressEvent, ViewStyle } from 'react-native';
import { radius, shadows, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import { useTheme } from '../../theme';
import type { IconProps } from '../Icons/types';
import { BottomSheetBase } from '../Overlays/BottomSheet';
import Popover from '../Overlays/Popover';
import type { Rect } from '../Overlays/popoverPosition';
import { useStrings } from '../StringsProvider';
import Text from '../Text/Text';
import { getWebKeyProps } from '../web';
import FieldButton, { FieldChevron } from './FieldButton';
import FieldFrame from './FieldFrame';
import SearchInput from './SearchInput';
import SelectOptions, { getOptionId, SelectOption } from './SelectOptions';
import type { InputSize } from './types';
import useField from './useField';

/** Screens narrower than this search in a sheet. */
const SHEET_BREAKPOINT = 600;
/** The tallest the list under the field gets */
const MAX_HEIGHT = 320;

interface ComboboxProps {
  /** The control of the field, to focus it for example */
  ref?: Ref<ComponentRef<typeof View>>;
  /** Style of the component's container */
  style?: StyleProp<ViewStyle>;
  /** Label of the field, which is also the title of the options */
  label: string;
  /** Options to choose one from */
  options: SelectOption[];
  /** Selected value of a controlled combobox. `null` selects nothing. */
  value?: SelectOption['value'] | null;
  /** Value an uncontrolled combobox starts with */
  defaultValue?: SelectOption['value'] | null;
  /** Called when the user chooses another option */
  onValueChange?: (value: SelectOption['value'], event: GestureResponderEvent) => void;
  /** Called with what the user types, and with `''` once they are done, to search for `options` yourself */
  onInputChange?: (text: string) => void;
  /**
   * Whether an option matches what the user typed. By default, its label contains it, ignoring case and accents. Set it
   * to `false` when `options` are already the matches.
   */
  filter?: false | ((option: SelectOption, text: string) => boolean);
  /** Shown when nothing matches. Defaults to `"No results"`. */
  emptyText?: string;
  /** Called when the control gets the focus */
  onFocus?: PressableProps['onFocus'];
  /** Called when the focus leaves the control, but not when it moves to the options */
  onBlur?: PressableProps['onBlur'];
  /** Shown while nothing is selected */
  placeholder?: string;
  /** Explains what to choose. An error message takes its place. */
  helperText?: string;
  /** Error message or empty string when no error */
  error?: string;
  /** Does not show error message when false */
  touched?: boolean;
  /** Show validated visual feedback when true */
  validated?: boolean;
  /** Disables any user interaction with component. Defaults to `false`. */
  disabled?: boolean;
  /** Size of the field. Defaults to `"medium"`. */
  size?: InputSize;
  /** Icon that decorates the start of the field */
  startIcon?: ComponentType<IconProps>;
  /** Name of the button that closes the sheet. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Space to leave under the options in the sheet, such as the bottom safe area. Defaults to `0`. */
  bottomInset?: number;
  /** Used to locate this component in end-to-end tests. Defaults to `"Combobox.Input"`. */
  testID?: string;
}

function simplify(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function matches(option: SelectOption, text: string) {
  return simplify(option.label).includes(simplify(text));
}

/**
 * A `Select` whose options the user narrows by typing, for long lists. On wide screens of the web the field is typed
 * in, with the options under it. Elsewhere, it opens a `BottomSheet` with a search field.
 */
function Combobox({
  ref,
  style,
  label,
  options,
  value,
  defaultValue = null,
  onValueChange,
  onInputChange,
  filter = matches,
  emptyText,
  onFocus,
  onBlur,
  placeholder,
  helperText,
  error = '',
  touched = false,
  validated = false,
  disabled = false,
  size = 'medium',
  startIcon,
  closeLabel,
  bottomInset,
  testID = 'Combobox.Input',
}: ComboboxProps) {
  const theme = useTheme();
  const strings = useStrings();
  const window = useWindowDimensions();
  const listId = `${useId()}list`;
  const [selected, setSelected] = useControllableState(value, defaultValue);
  const [open, setOpen] = useState(false);
  // What the user typed, or `null` to show the selected option
  const [text, setText] = useState<string | null>(null);
  const [activeState, setActive] = useState(-1);
  const [hasFocus, setHasFocus] = useState(false);
  const [anchor, setAnchor] = useState<Rect>();
  // State rather than refs, which the handlers must not read.
  const [box, setBox] = useState<ComponentRef<typeof View> | null>(null);
  const [control, setControl] = useState<ComponentRef<typeof View> | null>(null);
  const [search, setSearch] = useState<ComponentRef<typeof TextInput> | null>(null);
  useImperativeHandle(ref, () => control!, [control]);

  const field = useField({
    size,
    error,
    touched,
    validated,
    disabled,
    helperText,
    hasStartIcon: Boolean(startIcon),
    hasAction: true,
  });

  // Remembered, since the options found by a search may leave out the selected one.
  const found = options.find((option) => option.value === selected);
  const [remembered, setRemembered] = useState(found);
  if (found && (found.value !== remembered?.value || found.label !== remembered.label)) setRemembered(found);
  const selectedOption = found ?? (remembered?.value === selected ? remembered : undefined);

  const inline = Platform.OS === 'web' && window.width >= SHEET_BREAKPOINT;
  const shown = filter && text ? options.filter((option) => filter(option, text)) : options;
  const enabled = shown.flatMap((option, index) => (option.disabled ? [] : [index]));
  const selectedIndex = shown.findIndex((option) => option.value === selected);
  const activeIndex = enabled.includes(activeState)
    ? activeState
    : !text && enabled.includes(selectedIndex)
      ? selectedIndex
      : (enabled[0] ?? -1);

  function show() {
    if (disabled || open) return;

    box?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
    setActive(-1);
    setOpen(true);
  }

  /** Drops what was typed */
  function reset() {
    if (text === null) return;

    setText(null);
    onInputChange?.('');
  }

  function close() {
    setOpen(false);
    reset();
  }

  function choose(next: SelectOption['value'], event: GestureResponderEvent) {
    close();
    setRemembered(shown.find((option) => option.value === next));
    if (next === selected) return;

    setSelected(next);
    onValueChange?.(next, event);
  }

  function type(next: string) {
    setText(next);
    setActive(-1);
    show();
    onInputChange?.(next);
  }

  function move(offset: number) {
    if (!open) show();
    else if (enabled.length) {
      setActive(enabled[(enabled.indexOf(activeIndex) + offset + enabled.length) % enabled.length]);
    }
  }

  function handleKeyPress(event: TextInputKeyPressEvent) {
    const { key } = event.nativeEvent;

    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      move(key === 'ArrowDown' ? 1 : -1);
    } else if (key === 'Enter' && open && shown[activeIndex]) {
      event.preventDefault();
      choose(shown[activeIndex].value, event as unknown as GestureResponderEvent);
    } else if (key === 'Escape') {
      close();
    }
  }

  // What the web needs on an input that drives a list. React Native does not type all of it.
  const comboboxProps: object =
    Platform.OS === 'web'
      ? {
          role: 'combobox',
          'aria-expanded': open,
          'aria-autocomplete': 'list',
          'aria-controls': open ? listId : undefined,
          'aria-activedescendant': open && activeIndex >= 0 ? getOptionId(listId, activeIndex) : undefined,
        }
      : {};

  const list =
    shown.length > 0 ? (
      <SelectOptions
        id={listId}
        accessibilityLabel={label}
        options={shown}
        selected={selected}
        // Only where there are keys to move it
        activeIndex={Platform.OS === 'web' ? activeIndex : undefined}
        onSelect={choose}
      />
    ) : (
      <Text testID="Combobox.Empty" role="status" color={theme.text.secondary} style={styles.empty}>
        {emptyText ?? strings.noResults}
      </Text>
    );

  return (
    <>
      <FieldFrame
        boxRef={setBox}
        name="Combobox"
        field={field}
        style={style}
        label={label}
        hasFocus={hasFocus || open}
        disabled={disabled}
        validated={validated}
        isEmpty={!(text ?? selectedOption?.label ?? placeholder) && !open}
        error={error}
        helperText={helperText}
        startIcon={startIcon}
        onPress={() => {
          (control as unknown as { focus?: () => void } | null)?.focus?.();
          show();
        }}
        action={<FieldChevron testID="Combobox.Chevron" large={field.large} disabled={disabled} />}
      >
        {inline ? (
          <TextInput
            ref={setControl as unknown as Ref<ComponentRef<typeof TextInput>>}
            testID={testID}
            aria-label={label}
            {...field.accessibilityProps}
            {...comboboxProps}
            value={text ?? selectedOption?.label ?? ''}
            placeholder={hasFocus ? placeholder : undefined}
            placeholderTextColor={theme.text.secondary}
            editable={!disabled}
            autoComplete="off"
            autoCorrect={false}
            // Typing replaces the selected option.
            selectTextOnFocus
            // Enter chooses, without leaving the field.
            submitBehavior="submit"
            onChangeText={type}
            onKeyPress={handleKeyPress}
            {...({ onClick: show } as object)}
            onFocus={(event) => {
              setHasFocus(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setHasFocus(false);
              close();
              onBlur?.(event);
            }}
            style={[styles.input, field.inputStyle]}
          />
        ) : (
          <FieldButton
            ref={setControl}
            testID={testID}
            role="combobox"
            aria-label={label}
            aria-expanded={open}
            {...field.accessibilityProps}
            {...(Platform.OS === 'web' ? { 'aria-haspopup': 'dialog' } : { 'aria-valuetext': selectedOption?.label })}
            disabled={disabled}
            onPress={show}
            {...getWebKeyProps({ ' ': show, ArrowDown: show })}
            onFocus={(event) => {
              setHasFocus(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setHasFocus(false);
              if (!open) onBlur?.(event);
            }}
            text={selectedOption?.label ?? placeholder}
            placeholder={!selectedOption}
            inputStyle={field.inputStyle}
          />
        )}
      </FieldFrame>
      {inline ? (
        open &&
        anchor && (
          <Popover
            testID="Combobox.Popover"
            anchor={anchor}
            placement="bottom"
            onClose={() => setOpen(false)}
            style={[
              styles.popover,
              { width: anchor.width, backgroundColor: theme.background.elevated, boxShadow: shadows[3].boxShadow },
            ]}
          >
            {/* A press here must leave the focus in the field. */}
            <View
              testID="Combobox.Options"
              style={styles.options}
              {...({ onMouseDown: (event: { preventDefault: () => void }) => event.preventDefault() } as object)}
            >
              {list}
            </View>
          </Popover>
        )
      ) : (
        <BottomSheetBase
          ownScroll
          testID="Combobox.Sheet"
          visible={open}
          title={label}
          closeLabel={closeLabel}
          bottomInset={bottomInset}
          onClose={close}
        >
          {/* On the web, the focus waits for the layout, after the modal notes where to give it back. */}
          <View style={styles.sheet} onLayout={() => Platform.OS === 'web' && search?.focus()}>
            <SearchInput
              ref={setSearch}
              testID="Combobox.Search"
              label={label}
              {...comboboxProps}
              value={text ?? ''}
              onChangeText={type}
              onKeyPress={handleKeyPress}
              autoFocus={Platform.OS !== 'web'}
              autoComplete="off"
              autoCorrect={false}
              submitBehavior="submit"
            />
            {list}
          </View>
        </BottomSheetBase>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  input: {
    fontFamily: textStyles.bodyMedium.fontFamily,
    paddingBottom: sizes[8],
    paddingTop: 28,
    margin: 0,
    zIndex: 1,
  },
  popover: { maxHeight: MAX_HEIGHT, padding: sizes[4], borderRadius: radius[8] },
  options: { flexShrink: 1, minHeight: 0 },
  sheet: { flexShrink: 1, minHeight: 0, gap: sizes[12] },
  empty: { padding: sizes[12] },
});

export default Combobox;
export type { ComboboxProps };
