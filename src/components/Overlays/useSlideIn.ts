import { useEffect, useState } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { durations, easing } from '@pedrohalmeida/astro-tokens/native';

/**
 * Animates a panel in and out. It stays `mounted` after `visible` turns false, until it has left the screen.
 * `progress` goes from 0, outside, to 1, in place.
 */
export default function useSlideIn(visible: boolean, reducedMotion: boolean) {
  const [progress] = useState(() => new Animated.Value(0));
  const [mounted, setMounted] = useState(visible);

  if (visible && !mounted) setMounted(true);

  useEffect(() => {
    const [x1, y1, x2, y2] = visible ? easing.enter : easing.exit;
    const animation = Animated.timing(progress, {
      toValue: visible ? 1 : 0,
      duration: reducedMotion ? 0 : durations[300],
      easing: Easing.bezier(x1, y1, x2, y2),
      useNativeDriver: Platform.OS !== 'web',
    });

    animation.start(({ finished }) => {
      if (finished && !visible) setMounted(false);
    });

    return () => animation.stop();
  }, [visible, reducedMotion, progress]);

  return { progress, mounted: visible || mounted };
}
