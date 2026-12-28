import type { Ref } from 'react';
import type { ColorValue, GestureResponderEvent } from 'react-native';
import type Svg from 'react-native-svg';
import type { SvgProps } from 'react-native-svg';

import type { GradientID } from './utils';

export interface IconProps extends Omit<SvgProps, 'color' | 'onPress'> {
  ref?: Ref<Svg>;
  /** Id for icon gradient. Recomended to pass a unique value. */
  id?: string;
  /** A valid gradient name from `GradientID` */
  gradient?: GradientID;
  /** Width value */
  width?: number | string;
  /** Height value */
  height?: number | string;
  /** Icon color. Defaults to the theme's primary text color. */
  color?: ColorValue;
  /** Size value. This value will be used as icon's width and height internally */
  size?: number;
  /** Called when a single tap gesture is detected */
  onPress?: (event: GestureResponderEvent) => void;
}
