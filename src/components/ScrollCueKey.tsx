import { ChevronDown } from 'lucide-react-native';
import { type Insets, type StyleProp, TouchableOpacity, type ViewStyle } from 'react-native';

import { useLabels } from '../config/hooks';
import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';
import { usePressTravel } from '../skin/usePressTravel';

export type ScrollCueKeyProps = {
  size: number;
  iconSize: number;
  opacity: number;
  hitSlop: Insets;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

function PlatedScrollCueKey({ size, iconSize, hitSlop, onPress, style }: ScrollCueKeyProps) {
  const theme = useTheme();
  const labels = useLabels();
  const skin = usePlatedSkin();
  const press = usePressTravel();
  const face = size - skin.plateOffset.sm;

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={labels.scrollDown}
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
      activeOpacity={1}
      hitSlop={hitSlop}
      style={[style, { width: size, height: size }]}
    >
      <SkinSurface
        tone="yellow"
        plate="sm"
        radius={theme.borderRadius.tag}
        press={press.progress}
        faceStyle={{
          width: face,
          height: face,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ChevronDown size={iconSize} color={skin.tones.yellow.ink} strokeWidth={2} />
      </SkinSurface>
    </TouchableOpacity>
  );
}

export const ScrollCueKey = overridable('ScrollCueKey', PlatedScrollCueKey);
