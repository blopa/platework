import { useId } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

/** A left-to-right gradient, drawn with react-native-svg so no Expo module is needed. */
export function GradientFill({
  colors,
  style,
}: {
  colors: readonly string[];
  style?: StyleProp<ViewStyle>;
}) {
  const id = useId();

  return (
    <Svg style={style} preserveAspectRatio="none">
      <Defs>
        <LinearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          {colors.map((color, index) => (
            <Stop
              key={`${color}-${index}`}
              offset={colors.length > 1 ? index / (colors.length - 1) : 0}
              stopColor={color}
            />
          ))}
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
}
