import React from 'react';
import { Path } from 'react-native-svg';

import { IconProps } from '../types';
import BaseIcon from '../BaseIcon';
import useIconFill from '../useIconFill';

function StarFilled({
  id = 'StarFilledIcon',
  color,
  viewBox = '0 0 32 32',
  width = 32,
  height = 32,
  ...props
}: IconProps) {
  const fill = useIconFill({ gradient: props.gradient, color, id });

  return (
    <BaseIcon id={id} color={color} width={width} height={height} viewBox={viewBox} {...props}>
      <Path
        d="M16 4L19.668 11.9573L28 13.1674L21.936 19.2952L23.416 28L16 23.8289L8.58302 28L10.064 19.2952L4 13.1674L12.332 11.9573L16 4Z"
        fill={fill}
        fillOpacity="0.48"
      />
    </BaseIcon>
  );
}

export default StarFilled;
