import React, { ReactElement } from 'react';
import { TextProps } from 'react-native';
import type { ColorValue } from 'react-native';

import { useTheme } from '../../theme';
import type { ButtonIntent } from './types';
import { getIntentColors, isValidTextComponent } from './utils';

interface LinkProps extends TextProps {
  children: ReactElement;
  /** Purpose of the link, which sets its color. Defaults to `"primary"`. */
  intent?: ButtonIntent;
  /** Link press callback */
  onPress: () => void;
}

/**
 * For inline links in paragraphs and informative texts. Regular links navigate to other pages or external content.
 */
function Link({ children, onPress, intent = 'primary', ...props }: LinkProps) {
  const theme = useTheme();

  return isValidTextComponent(children)
    ? React.cloneElement(children as ReactElement<TextProps & { color?: ColorValue }>, {
        ...props,
        color: getIntentColors(theme, intent).foreground,
        onPress,
        style: { textDecorationLine: 'underline' },
      })
    : null;
}

export default Link;
export type { LinkProps };
