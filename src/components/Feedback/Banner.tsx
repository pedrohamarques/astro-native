import React, { ComponentRef, ComponentType, Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, ViewProps } from 'react-native';
import { radius, sizes } from '@pedrohalmeida/astro-tokens/native';

import { useTheme } from '../../theme';
import type { IconProps } from '../Icons/types';
import Text from '../Text/Text';
import { ActionButton, DismissButton, FeedbackAction } from './FeedbackControls';
import { getStatusColors } from './status';
import type { StatusIntent } from './status';
import { STATUS_ICONS } from './statusIcons';
import { useStrings } from '../StringsProvider';

export type BannerIntent = Exclude<StatusIntent, 'inverse'>;

export interface BannerProps extends Omit<ViewProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Text of the message */
  children: string;
  /** Short heading above the message */
  title?: string;
  /** Meaning of the message, which sets its colors and icon. Defaults to `"info"`. */
  intent?: BannerIntent;
  /** Icon shown in place of the one of the `intent` */
  icon?: ComponentType<IconProps>;
  /** One thing the user can do about the message */
  action?: FeedbackAction;
  /** Adds a close button. The banner stays until you remove it. */
  onDismiss?: (event: GestureResponderEvent) => void;
  /** Name of the close button. Defaults to `"Dismiss"`. */
  dismissLabel?: string;
  /** Used to locate this component in end-to-end tests. Defaults to `"Banner"`. */
  testID?: string;
}

/**
 * A message that stays in the layout, about the screen or a section of it, such as a payment that is late. Use a toast
 * for the result of an action, and a `Modal` when the user has to answer before going on.
 *
 * A `danger` banner is announced by screen readers at once, and the others when they are done with what they read.
 */
function Banner({
  children,
  title,
  intent = 'info',
  icon,
  action,
  onDismiss,
  dismissLabel,
  testID = 'Banner',
  style,
  ...props
}: BannerProps) {
  const strings = useStrings();
  const theme = useTheme();
  const { backgroundColor, color } = getStatusColors(theme, intent, 'subtle');
  const Icon = icon ?? STATUS_ICONS[intent];

  return (
    <View
      testID={testID}
      role={intent === 'danger' ? 'alert' : 'status'}
      {...props}
      style={[styles.banner, { backgroundColor }, style]}
    >
      {Icon && <Icon testID={`${testID}.Icon`} size={sizes[24]} color={color} />}
      <View style={styles.content}>
        {title !== undefined && (
          <Text variant="bodySmallStrong" color={color}>
            {title}
          </Text>
        )}
        <Text variant="bodySmall" color={color}>
          {children}
        </Text>
        {action && (
          <View style={styles.action}>
            <ActionButton testID={`${testID}.Action`} color={color} {...action} />
          </View>
        )}
      </View>
      {onDismiss && (
        <DismissButton
          testID={`${testID}.Dismiss`}
          label={dismissLabel ?? strings.dismiss}
          color={color}
          onPress={onDismiss}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: sizes[12],
    padding: sizes[16],
    borderRadius: radius[16],
  },
  content: { flex: 1, gap: sizes[4] },
  action: { alignItems: 'flex-start' },
});

export default Banner;
