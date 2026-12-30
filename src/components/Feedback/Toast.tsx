import React, { ComponentRef, Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, ViewProps } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import Card from '../Content/Card';
import Text from '../Text/Text';
import type { BannerIntent } from './Banner';
import { ActionButton, DismissButton, FeedbackAction } from './FeedbackControls';
import { getStatusColors } from './status';
import { STATUS_ICONS } from './statusIcons';
import { useStrings } from '../StringsProvider';

/** The widest a toast gets on large screens. */
const MAX_WIDTH = 480;

export interface ToastProps extends Omit<ViewProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Text of the message */
  message: string;
  /** Meaning of the message, which sets its colors and icon. Defaults to `"neutral"`. */
  intent?: BannerIntent;
  /** One thing the user can do about the message, such as "Undo" */
  action?: FeedbackAction;
  /** Adds a close button */
  onDismiss?: (event: GestureResponderEvent) => void;
  /** Name of the close button. Defaults to `"Dismiss"`. */
  dismissLabel?: string;
  /** Used to locate this component in end-to-end tests. Defaults to `"Toast"`. */
  testID?: string;
}

/**
 * The look of a toast. To show one over the screen, call `useToast().show()` inside a `ToastProvider`, which also
 * announces it and removes it in time.
 */
function Toast({
  message,
  intent = 'neutral',
  action,
  onDismiss,
  dismissLabel,
  testID = 'Toast',
  style,
  ...props
}: ToastProps) {
  const strings = useStrings();
  const theme = useTheme();
  const { backgroundColor, color } = getStatusColors(theme, intent, 'solid');
  const Icon = STATUS_ICONS[intent];

  return (
    <Card testID={testID} elevation={3} padding={12} {...props} style={[styles.toast, { backgroundColor }, style]}>
      {Icon && <Icon testID={`${testID}.Icon`} size={sizes[24]} color={color} />}
      <Text variant="bodySmall" color={color} style={styles.message}>
        {message}
      </Text>
      {action && <ActionButton testID={`${testID}.Action`} color={color} {...action} />}
      {onDismiss && (
        <DismissButton
          testID={`${testID}.Dismiss`}
          label={dismissLabel ?? strings.dismiss}
          color={color}
          onPress={onDismiss}
        />
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  toast: { width: '100%', maxWidth: MAX_WIDTH, flexDirection: 'row', alignItems: 'center', gap: sizes[12] },
  message: { flex: 1 },
});

export default Toast;
