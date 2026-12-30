import React, { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import CloseIcon from '../../icons/CloseIcon';
import IconButton from '../Buttons/IconButton';
import Text from '../Text/Text';
import type { OverlayCloseEvent } from './Overlay';
import { useStrings } from '../StringsProvider';

export interface DialogProps {
  /** Whether the dialog is open */
  visible: boolean;
  /** Called when the user asks to close the dialog. Set `visible` to `false` there. */
  onClose?: (event?: OverlayCloseEvent) => void;
  /** Heading of the dialog, which is also its name */
  title?: string;
  /** Name read by screen readers, for a dialog without a `title` */
  accessibilityLabel?: string;
  children?: ReactNode;
  /** Actions under the content, which stay in place while it scrolls */
  footer?: ReactNode;
  /**
   * Whether the user can close the dialog with the close button, the scrim, Escape or the back button of Android. Set
   * it to `false` when the user has to choose one of the actions. Defaults to `true`.
   */
  dismissible?: boolean;
  /** Name of the close button. Defaults to `"Close"`. */
  closeLabel?: string;
}

type DialogContentProps = Pick<DialogProps, 'title' | 'children' | 'footer' | 'onClose' | 'closeLabel'> & {
  dismissible: boolean;
  testID: string;
  /** For content that is a list which scrolls on its own, since a list inside a scroll view cannot be virtualized */
  ownScroll?: boolean;
};

/** Title, close button, scrolling content and actions of a `Modal` or `BottomSheet`. */
function DialogContent({
  title,
  children,
  footer,
  onClose,
  dismissible,
  closeLabel,
  testID,
  ownScroll,
}: DialogContentProps) {
  const strings = useStrings();

  return (
    <>
      {(title !== undefined || dismissible) && (
        <View style={styles.header}>
          <View style={styles.title}>
            {title !== undefined && (
              <Text variant="headingMedium" aria-level={2}>
                {title}
              </Text>
            )}
          </View>
          {dismissible && (
            <IconButton
              testID={`${testID}.Close`}
              icon={CloseIcon}
              variant="ghost"
              intent="neutral"
              size="small"
              accessibilityLabel={closeLabel ?? strings.close}
              onPress={(event) => onClose?.(event)}
            />
          )}
        </View>
      )}
      {ownScroll ? (
        <View style={styles.list}>{children}</View>
      ) : (
        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      )}
      {footer !== undefined && <View style={styles.footer}>{footer}</View>}
    </>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: sizes[8] },
  title: { flex: 1 },
  body: { flexGrow: 0, flexShrink: 1 },
  bodyContent: { gap: sizes[12] },
  list: { flexShrink: 1, minHeight: 0 },
  footer: { gap: sizes[8] },
});

export default DialogContent;
