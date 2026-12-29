import type { ComponentRef, ComponentType, Ref } from 'react';
import type { PressableProps, View } from 'react-native';

import type { IconProps } from '../Icons/types';
import type { Size } from '../sizes';

export type ButtonSize = Size;

export type ButtonIntent = 'primary' | 'success' | 'danger' | 'neutral' | 'inverse';

export type ButtonVariant = 'solid' | 'subtle' | 'outline' | 'ghost' | 'link';

interface CommonButtonProps extends Omit<PressableProps, 'children'> {
  ref?: Ref<ComponentRef<typeof View>>;
  /** Purpose of the button, which sets its colors. Use `"inverse"` on inverse backgrounds. Defaults to `"primary"`. */
  intent?: ButtonIntent;
  /** Shows activity indicator inside button when true. Defaults to `false`.  */
  loading?: boolean;
  /** Opacity of the pressed button. */
  opacity?: number;
  /** Specifies button size. Defaults to `"medium"`. */
  size?: ButtonSize;
}

export interface ButtonProps extends CommonButtonProps {
  /** Text to be shown inside the button */
  children: string;
  /** How prominent the button is. `"link"` looks like a link. Defaults to `"solid"`. */
  variant?: ButtonVariant;
  /** Button fills entire parent when set to true. Defaults to `false`. */
  fill?: boolean;
  /** Icon shown before the text */
  startIcon?: ComponentType<IconProps>;
  /** Icon shown after the text */
  endIcon?: ComponentType<IconProps>;
}

export interface IconButtonProps extends CommonButtonProps {
  /** Icon to show */
  icon: ComponentType<IconProps>;
  /** Name read by screen readers, since the button shows no text */
  accessibilityLabel: string;
  /** How prominent the button is. Defaults to `"solid"`. */
  variant?: Exclude<ButtonVariant, 'link'>;
}
