import React, { ComponentRef, ComponentType, Ref, useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, PressableProps, StyleProp, ViewStyle } from 'react-native';
import { radius, sizes, textStyles } from '@pedrohalmeida/astro-tokens/native';

import useControllableState from '../../hooks/useControllableState';
import ArrowChevronDownIcon from '../../icons/ArrowChevronDownIcon';
import { useTheme } from '../../theme';
import type { IconProps } from '../Icons/types';
import { BottomSheetBase } from '../Overlays/BottomSheet';
import Text from '../Text/Text';
import { getWebFocusStyle, getWebKeyProps } from '../web';
import FieldFrame from './FieldFrame';
import SelectOptions, { SelectOption } from './SelectOptions';
import type { InputSize } from './types';
import useField, { ICON_SIZE } from './useField';

interface SelectProps {
  /** The control that opens the options, to focus it for example */
  ref?: Ref<ComponentRef<typeof View>>;
  /** Style of the component's container */
  style?: StyleProp<ViewStyle>;
  /** Label of the field, which is also the title of the options */
  label: string;
  /** Options to choose one from */
  options: SelectOption[];
  /** Selected value of a controlled select. `null` selects nothing. */
  value?: SelectOption['value'] | null;
  /** Value an uncontrolled select starts with */
  defaultValue?: SelectOption['value'] | null;
  /** Called when the user chooses another option */
  onValueChange?: (value: SelectOption['value'], event: GestureResponderEvent) => void;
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
  /** Name of the button that closes the options. Defaults to `"Close"`. */
  closeLabel?: string;
  /** Space to leave under the options, such as the bottom safe area of the screen. Defaults to `0`. */
  bottomInset?: number;
  /** Used to locate this component in end-to-end tests. Defaults to `"Select.Input"`. */
  testID?: string;
}

/**
 * A field that opens a list in a `BottomSheet`, for choosing one of many options. With only a few, a `RadioGroup` or a
 * `ChipGroup` shows them all at once.
 */
function Select({
  ref,
  style,
  label,
  options,
  value,
  defaultValue = null,
  onValueChange,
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
  testID = 'Select.Input',
}: SelectProps) {
  const theme = useTheme();
  const [selected, setSelected] = useControllableState(value, defaultValue);
  const [open, setOpen] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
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

  const option = options.find((item) => item.value === selected);
  const text = option?.label ?? placeholder;

  function show() {
    if (!disabled) setOpen(true);
  }

  function choose(next: SelectOption['value'], event: GestureResponderEvent) {
    setOpen(false);
    if (next === selected) return;

    setSelected(next);
    onValueChange?.(next, event);
  }

  return (
    <>
      <FieldFrame
        name="Select"
        field={field}
        style={style}
        label={label}
        hasFocus={hasFocus || open}
        disabled={disabled}
        validated={validated}
        isEmpty={!text && !open}
        error={error}
        helperText={helperText}
        startIcon={startIcon}
        onPress={show}
        action={
          <View
            aria-hidden
            style={[styles.chevron, { top: field.large ? sizes[20] : sizes[16] }]}
            testID="Select.Chevron"
          >
            <ArrowChevronDownIcon
              width={ICON_SIZE}
              height={ICON_SIZE}
              color={disabled ? theme.text.disabled : theme.text.secondary}
            />
          </View>
        }
      >
        <Pressable
          ref={ref}
          testID={testID}
          role="combobox"
          aria-label={label}
          aria-expanded={open}
          {...field.accessibilityProps}
          // Browsers read the value from the text of a combobox.
          {...(Platform.OS === 'web' ? { 'aria-haspopup': 'dialog' } : { 'aria-valuetext': text ?? '' })}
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
          style={[styles.control, getWebFocusStyle(theme.border.focus)]}
        >
          <Text
            numberOfLines={1}
            style={[
              styles.value,
              field.inputStyle,
              { color: disabled ? theme.text.disabled : option ? theme.text.primary : theme.text.secondary },
            ]}
          >
            {/* A non-breaking space keeps the height of an empty field. The web collapses an ordinary one. */}
            {text || '\u00a0'}
          </Text>
        </Pressable>
      </FieldFrame>
      <BottomSheetBase
        ownScroll
        testID="Select.Sheet"
        visible={open}
        title={label}
        closeLabel={closeLabel}
        bottomInset={bottomInset}
        onClose={() => setOpen(false)}
      >
        <SelectOptions accessibilityLabel={label} options={options} selected={selected} onSelect={choose} />
      </BottomSheetBase>
    </>
  );
}

const styles = StyleSheet.create({
  control: { borderRadius: radius[8] },
  value: {
    fontFamily: textStyles.bodyMedium.fontFamily,
    paddingBottom: sizes[8],
    paddingTop: 28,
  },
  chevron: { position: 'absolute', end: sizes[16], zIndex: 2, pointerEvents: 'none' },
});

export default Select;
export type { SelectProps };
