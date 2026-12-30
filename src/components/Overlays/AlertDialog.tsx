import React, { ComponentRef, ReactNode, Ref, useId } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import type { GestureResponderEvent, StyleProp, ViewStyle } from 'react-native';
import { sizes } from '@pedrohalmeida/astro-tokens/native';

import useReducedMotion from '../../hooks/useReducedMotion';
import Button from '../Buttons/Button';
import Card from '../Content/Card';
import { useStrings } from '../StringsProvider';
import Text from '../Text/Text';
import Overlay, { OverlayCloseEvent } from './Overlay';

/** The widest it gets on large screens. */
const MAX_WIDTH = 400;

export interface AlertDialogProps {
  /** The panel of the dialog */
  ref?: Ref<ComponentRef<typeof View>>;
  style?: StyleProp<ViewStyle>;
  /** Whether the dialog is open */
  visible: boolean;
  /** The question to answer, which is also the name of the dialog */
  title: string;
  /** What happens on confirming. A string is shown as text. */
  children?: ReactNode;
  /** Name of the button that does the action, such as `"Delete"` */
  confirmLabel: string;
  /** Name of the button that gives up. Defaults to `"Cancel"`. */
  cancelLabel?: string;
  /** Color of the confirm button. Use `"primary"` for an action that loses nothing. Defaults to `"danger"`. */
  intent?: 'primary' | 'danger';
  /** Keeps the dialog busy while the action runs, when nothing can cancel it. Defaults to `false`. */
  loading?: boolean;
  /** Called when the user confirms. Set `visible` to `false` there, or once the action ends. */
  onConfirm: (event: GestureResponderEvent) => void;
  /** Called when the user cancels, with the button, Escape or the back button of Android. Set `visible` to `false`. */
  onCancel: (event?: OverlayCloseEvent) => void;
  /** Used to locate this component in end-to-end tests. Defaults to `"AlertDialog"`. */
  testID?: string;
}

/**
 * Asks the user to confirm or cancel an action that is risky, such as one that cannot be undone. It interrupts, so keep
 * it for those. A touch outside does not close it. Use a `Modal` for a task with more than these two answers.
 */
function AlertDialog({
  ref,
  style,
  visible,
  title,
  children,
  confirmLabel,
  cancelLabel,
  intent = 'danger',
  loading = false,
  onConfirm,
  onCancel,
  testID = 'AlertDialog',
}: AlertDialogProps) {
  const strings = useStrings();
  const reducedMotion = useReducedMotion();
  const descriptionId = useId();
  const web = Platform.OS === 'web';

  return (
    <Overlay
      testID={testID}
      visible={visible}
      onClose={onCancel}
      dismissible={!loading}
      closeOnBackdrop={false}
      accessibilityLabel={title}
      animationType={reducedMotion ? 'none' : 'fade'}
      containerStyle={styles.container}
    >
      <Card
        ref={ref}
        testID={`${testID}.Panel`}
        elevation={4}
        padding={24}
        // `react-native-web` draws its modals as dialogs, so the alert has to be said inside.
        {...(web
          ? { role: 'alertdialog', 'aria-label': title, 'aria-describedby': children ? descriptionId : undefined }
          : { 'aria-modal': true })}
        style={[styles.panel, style]}
      >
        <Text variant="headingMedium" aria-level={2}>
          {title}
        </Text>
        {children !== undefined && (
          <ScrollView style={styles.body}>
            <View nativeID={descriptionId}>{typeof children === 'string' ? <Text>{children}</Text> : children}</View>
          </ScrollView>
        )}
        {/* Cancel comes first, so the focus of the web starts on the answer that does no harm. */}
        <View style={styles.actions}>
          <Button
            testID={`${testID}.Cancel`}
            variant="ghost"
            intent="neutral"
            disabled={loading}
            onPress={(event) => onCancel(event)}
          >
            {cancelLabel ?? strings.cancel}
          </Button>
          <Button testID={`${testID}.Confirm`} intent={intent} loading={loading} onPress={onConfirm}>
            {confirmLabel}
          </Button>
        </View>
      </Card>
    </Overlay>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', padding: sizes[24] },
  panel: { width: '100%', maxWidth: MAX_WIDTH, maxHeight: '100%', gap: sizes[16] },
  body: { flexGrow: 0, flexShrink: 1 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: sizes[8] },
});

export default AlertDialog;
