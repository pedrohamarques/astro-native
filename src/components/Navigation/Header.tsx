import React, { ComponentRef, ReactNode, Ref } from 'react';
import { I18nManager, StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, ViewProps } from 'react-native';
import { borders, sizes } from '@pedrohalmeida/astro-tokens/native';

import ArrowLeftIcon from '../../icons/ArrowLeftIcon';
import ArrowRightIcon from '../../icons/ArrowRightIcon';
import { useTheme } from '../../theme';
import IconButton from '../Buttons/IconButton';
import Text from '../Text/Text';
import { useStrings } from '../StringsProvider';

export interface HeaderProps extends Omit<ViewProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Name of the screen */
  title: string;
  /** Secondary text, under the title */
  subtitle?: string;
  /** Shows a back button, which calls this */
  onBack?: (event: GestureResponderEvent) => void;
  /** Name of the back button. Defaults to `"Back"`. */
  backLabel?: string;
  /** Content before the title, in place of the back button, such as a menu button */
  leading?: ReactNode;
  /** Actions after the title, such as one or two `IconButton`s */
  trailing?: ReactNode;
  /** Space above the content, such as the top safe area of the screen. Defaults to `0`. */
  topInset?: number;
  /** Used to locate this component in end-to-end tests. Defaults to `"Header"`. */
  testID?: string;
}

/**
 * The bar at the top of a screen, with its title, the way back and its main actions. The title is a level 1 heading, so
 * use one `Header` per screen.
 */
function Header({
  title,
  subtitle,
  onBack,
  backLabel,
  leading,
  trailing,
  topInset = 0,
  testID = 'Header',
  style,
  ...props
}: HeaderProps) {
  const strings = useStrings();
  const theme = useTheme();
  const before =
    leading ??
    (onBack && (
      <IconButton
        testID={`${testID}.Back`}
        // Points to where the previous screen is, which is on the right in right-to-left layouts.
        icon={I18nManager.isRTL ? ArrowRightIcon : ArrowLeftIcon}
        variant="ghost"
        intent="neutral"
        size="small"
        accessibilityLabel={backLabel ?? strings.back}
        onPress={onBack}
      />
    ));

  return (
    <View
      testID={testID}
      {...props}
      style={[
        styles.header,
        { paddingTop: topInset, backgroundColor: theme.background.default, borderBottomColor: theme.border.subtle },
        style,
      ]}
    >
      <View style={styles.row}>
        {before}
        <View style={styles.titles}>
          <Text variant="headingSmall" aria-level={1} numberOfLines={2}>
            {title}
          </Text>
          {subtitle !== undefined && (
            <Text variant="bodySmall" color={theme.text.secondary} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
        {trailing !== undefined && <View style={styles.trailing}>{trailing}</View>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { alignSelf: 'stretch', borderBottomWidth: borders[1] },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: sizes[56],
    paddingHorizontal: sizes[8],
    paddingVertical: sizes[4],
  },
  // With the padding of the row, the title starts 16 from the edge when nothing is before it.
  titles: { flex: 1, paddingHorizontal: sizes[8] },
  trailing: { flexDirection: 'row', alignItems: 'center', gap: sizes[4] },
});

export default Header;
