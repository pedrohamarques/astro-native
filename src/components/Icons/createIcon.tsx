import React, { useId } from 'react';
import { Path } from 'react-native-svg';
import type { PathProps } from 'react-native-svg';

import BaseIcon from './BaseIcon';
import useIconFill from './useIconFill';
import type { IconProps } from './types';

/**
 * Builds an icon component from the paths of its SVG file. `scripts/generate-icons.mjs` calls it.
 */
export default function createIcon(displayName: string, viewBox: string, paths: PathProps[]) {
  // The box of a straight stroke has no height or width, so a gradient measured on it would not show.
  const gradientArea = paths.some((path) => path.stroke) ? viewBox : undefined;

  function Icon({ id, color, gradient, ...props }: IconProps) {
    // Unique by default, so that two icons never share a gradient.
    const generatedId = useId();
    const gradientId = id ?? `${displayName}-${generatedId}`;
    const fill = useIconFill({ gradient, color, id: gradientId });

    return (
      <BaseIcon viewBox={viewBox} {...props} gradient={gradient} gradientArea={gradientArea} id={gradientId}>
        {paths.map(({ stroke, fill: brandColor, ...path }, index) => (
          <Path key={index} {...path} {...(stroke ? { fill: 'none', stroke: fill } : { fill: brandColor ?? fill })} />
        ))}
      </BaseIcon>
    );
  }
  Icon.displayName = displayName;

  return Icon;
}
