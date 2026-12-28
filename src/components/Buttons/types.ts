import { PressableProps } from 'react-native';

import { IconID } from '../Icons/types';
import type { Size } from '../sizes';

export type ButtonSize = Size;

export type ButtonIntent = 'primary' | 'success' | 'danger' | 'neutral' | 'inverse';

export interface ButtonProps extends PressableProps {
  /** Purpose of the button, which sets its colors. Use `"inverse"` on inverse backgrounds. Defaults to `"primary"`. */
  intent?: ButtonIntent;
  /** Button fills entire parent when set to true. Defaults to `false`. */
  fill?: boolean;
  /** Shows activity indicator inside button when true. Defaults to `false`.  */
  loading?: boolean;
  /** Opacity of the pressed button. */
  opacity?: number;
  /** Specifies button size. Defaults to `"medium"`. */
  size?: ButtonSize;
  /** Text to be shown inside the button */
  text: string;
}

export interface IconLabelButtonProps extends ButtonProps {
  /** Name of valid Astro's icon in PascalCase */
  icon: IconID;
  /** Whether icon will be positioned on left or right of text. Defaults to `"left"`. */
  iconPosition?: 'left' | 'right';
}

export interface IconButtonProps extends Omit<ButtonProps, 'text' | 'fill'> {
  /** Name of valid Astro's icon in PascalCase */
  icon: IconID;
}
