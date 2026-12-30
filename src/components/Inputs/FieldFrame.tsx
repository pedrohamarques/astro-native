import React, { ComponentRef, ComponentType, ReactNode, Ref } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { borders, radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import type { IconProps } from '../Icons/types';
import Text from '../Text/Text';
import FieldIcon from './FieldIcon';
import InputLabel from './InputLabel';
import InputMessage from './InputErrorMessage';
import InputStatusIcon from './InputStatusIcon';
import type useField from './useField';
import { SLOT_SIZE } from './useField';
import { getInputBackgroundColor, getInputBorderColor } from './utils';

interface FieldFrameProps {
  ref?: Ref<ComponentRef<typeof View>>;
  /** The bordered box, without the message under it */
  boxRef?: Ref<ComponentRef<typeof View>>;
  /** Prefix of the test IDs */
  name: string;
  /** What `useField` returned for this field */
  field: ReturnType<typeof useField>;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  label: string;
  hasFocus: boolean;
  disabled: boolean;
  validated: boolean;
  /** Lets the label rest inside the field while it is empty. Without it, the label stays on the border. */
  isEmpty?: boolean;
  error: string;
  helperText?: string;
  /** Character count, shown under the field */
  count?: string;
  startIcon?: ComponentType<IconProps>;
  endIcon?: ComponentType<IconProps>;
  /** Shows an icon for errors and validated values. Defaults to `true`. */
  statusIcon?: boolean;
  /** Buttons over the end of the field. They stay outside it, so screen readers and the keyboard reach them. */
  action?: ReactNode;
  /** Focuses or opens the input, which is the accessible element. This only widens the area that does it. */
  onPress: () => void;
  /** The input */
  children: ReactNode;
}

/**
 * The frame shared by the inputs: a bordered box with a floating label and icons, and the helper text or error
 * message under it.
 */
function FieldFrame({
  ref,
  boxRef,
  name,
  field,
  style,
  containerStyle,
  label,
  hasFocus,
  disabled,
  validated,
  isEmpty,
  error,
  helperText,
  count,
  startIcon,
  endIcon,
  statusIcon = true,
  action,
  onPress,
  children,
}: FieldFrameProps) {
  const theme = useTheme();
  const { hasError, isValidated, large, baseSize, paddingStart } = field;
  const hasSlot = Boolean(action) || (statusIcon && (hasError || isValidated));
  const message = <InputMessage id={field.messageId} error={error} hasError={hasError} helperText={helperText} />;

  return (
    <View ref={ref} testID={name} style={style}>
      <View>
        <Pressable
          ref={boxRef}
          testID={`${name}.Container`}
          accessible={false}
          tabIndex={-1}
          disabled={disabled}
          onPress={onPress}
          style={[
            styles.container,
            {
              backgroundColor: getInputBackgroundColor(theme, { disabled }),
              borderColor: getInputBorderColor(theme, { disabled, hasError, validated, hasFocus }),
            },
            containerStyle,
          ]}
        >
          <InputLabel
            disableAnimation={isEmpty === undefined}
            isEmpty={isEmpty}
            hasFocus={hasFocus}
            disabled={disabled}
            hasError={hasError}
            validated={validated}
            large={large}
            baseSize={baseSize}
            start={paddingStart}
            label={label}
          />
          {children}
          {statusIcon && !action && <InputStatusIcon hasError={hasError} isValidated={isValidated} large={large} />}
        </Pressable>
        {startIcon && (
          <FieldIcon
            testID={`${name}.StartIcon`}
            icon={startIcon}
            disabled={disabled}
            large={large}
            position={{ start: baseSize }}
          />
        )}
        {endIcon && (
          <FieldIcon
            testID={`${name}.EndIcon`}
            icon={endIcon}
            disabled={disabled}
            large={large}
            position={{ end: sizes[16] + (hasSlot ? SLOT_SIZE + sizes[8] : 0) }}
          />
        )}
        {action}
      </View>
      {count === undefined ? (
        message
      ) : (
        <View style={styles.footer}>
          <View style={styles.message}>{message}</View>
          <Text nativeID={field.countId} variant="caption" color={theme.text.secondary} style={styles.count}>
            {count}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderWidth: borders[1], borderRadius: radius[8] },
  footer: { flexDirection: 'row', alignItems: 'flex-start', gap: sizes[8] },
  message: { flex: 1 },
  count: { paddingTop: sizes[4], paddingHorizontal: sizes[4] },
});

export default FieldFrame;
