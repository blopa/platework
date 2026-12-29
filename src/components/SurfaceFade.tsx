import { useId } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { DECORATIVE_SVG_PROPS } from '../utils/decorativeSvgProps';

export type FadeStop = { at: number; opacity: number };

export type SurfaceFadeProps = {
  color: string;
  stops: readonly FadeStop[];
  direction: 'down' | 'right';
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

/**
 * Fades content into the surface behind it. Each stop carries its own opacity because
 * react-native-svg drops the alpha of a stop colour on iOS and Android.
 */
export function SurfaceFade({ color, stops, direction, style, testID }: SurfaceFadeProps) {
  const id = useId();
  const end = direction === 'down' ? { x2: '0', y2: '1' } : { x2: '1', y2: '0' };

  return (
    <View pointerEvents="none" style={style} testID={testID}>
      <Svg width="100%" height="100%" preserveAspectRatio="none" {...DECORATIVE_SVG_PROPS}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" {...end}>
            {stops.map(({ at, opacity }) => (
              <Stop key={at} offset={at} stopColor={color} stopOpacity={opacity} />
            ))}
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
