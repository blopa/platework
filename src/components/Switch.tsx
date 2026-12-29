import { Check } from 'lucide-react-native';
import { Pressable, type StyleProp, View, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { useHaptics } from '../config/hooks';
import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';

export const FLAT_SWITCH_WIDTH = 52;
export const PLATED_TRACK_WIDTH = 58;

const TRACK_HEIGHT = 32;
const THUMB_SIZE = 22;
const THUMB_INSET = 3;
const THUMB_TRAVEL_MS = 90;

export type SwitchProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel: string;
  disabled?: boolean;
  testID?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedSwitch({
  value,
  onValueChange,
  accessibilityLabel,
  disabled = false,
  testID,
  className,
  style,
}: SwitchProps) {
  const haptics = useHaptics();
  const theme = useTheme();
  const { colors } = theme;
  const skin = usePlatedSkin();
  const outline = skin.outline.strong;
  const inner = PLATED_TRACK_WIDTH - outline * 2;
  const travel = inner - THUMB_SIZE - THUMB_INSET * 2;
  const plate = skin.plateOffset.sm;
  const { tones } = skin;
  const trackOutline = value ? tones.primary.outline : tones.dark.outline;
  const thumbFill = value ? tones.yellow.fill : tones.dark.inkSoft;
  const thumbOutline = value ? tones.yellow.outline : tones.dark.outline;
  const thumbStyle = useAnimatedStyle(
    () => ({
      transform: [{ translateX: withTiming(value ? travel : 0, { duration: THUMB_TRAVEL_MS }) }],
    }),
    [value, travel]
  );

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value, disabled }}
      aria-checked={value}
      aria-disabled={disabled}
      disabled={disabled}
      hitSlop={8}
      onPress={() => {
        haptics.toggle(!value);
        onValueChange(!value);
      }}
      testID={testID}
      className={className}
      style={[{ width: PLATED_TRACK_WIDTH + plate, height: TRACK_HEIGHT + plate }, style]}
    >
      <View
        style={{
          position: 'absolute',
          left: plate,
          top: plate,
          width: PLATED_TRACK_WIDTH,
          height: TRACK_HEIGHT,
          borderRadius: theme.borderRadius.inner,
          backgroundColor: tones.dark.plate,
        }}
      />
      <View
        style={{
          width: PLATED_TRACK_WIDTH,
          height: TRACK_HEIGHT,
          borderRadius: theme.borderRadius.inner,
          borderWidth: outline,
          borderColor: trackOutline,
          backgroundColor: value ? tones.primary.fill : colors.background.primary,
          justifyContent: 'center',
        }}
      >
        <Animated.View
          style={[
            {
              marginLeft: THUMB_INSET,
              width: THUMB_SIZE,
              height: THUMB_SIZE,
              borderRadius: theme.borderRadius.tag,
              borderWidth: skin.outline.regular,
              borderColor: thumbOutline,
              backgroundColor: thumbFill,
              alignItems: 'center',
              justifyContent: 'center',
            },
            thumbStyle,
          ]}
        >
          {value ? <Check size={14} color={tones.yellow.ink} strokeWidth={4} /> : null}
        </Animated.View>
      </View>
    </Pressable>
  );
}

export const Switch = overridable('Switch', PlatedSwitch);
