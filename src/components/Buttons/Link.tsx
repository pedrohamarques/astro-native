import React, { ComponentRef, ReactElement, Ref } from 'react';
import { Text } from 'react-native';
import type { GestureResponderEvent, TextProps } from 'react-native';

import { useTheme } from '../../theme';
import { getWebKeyProps } from '../web';
import type { ButtonIntent } from './types';
import { getIntentColors } from './utils';

interface LinkProps extends Omit<TextProps, 'children' | 'onPress'> {
  ref?: Ref<ComponentRef<typeof Text>>;
  /** The text of the link: a `Text` or one of the library's text components. */
  children: ReactElement<TextProps>;
  /** Purpose of the link, which sets its color. Defaults to `"primary"`. */
  intent?: ButtonIntent;
  /** Link press callback */
  onPress: (event: GestureResponderEvent) => void;
}

/**
 * For inline links in paragraphs and informative texts. Regular links navigate to other pages or external content.
 */
function Link({ children, onPress, intent = 'primary', style, ...props }: LinkProps) {
  const theme = useTheme();

  return React.cloneElement(children, {
    ...props,
    ...getWebKeyProps({ Enter: onPress }),
    role: 'link',
    onPress,
    style: [
      children.props.style,
      { color: getIntentColors(theme, intent).foreground, textDecorationLine: 'underline' },
      style,
    ],
  } as TextProps);
}

export default Link;
export type { LinkProps };
