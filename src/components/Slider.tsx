import SliderComponent from '@react-native-community/slider';
import { useState } from 'react';
import { type StyleProp, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';
import { GradientFill } from './GradientFill';

export type SliderProps = {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  trackColor?: string;
  thumbColor?: string;
  useGradient?: boolean;
  gradientColors?: readonly [string, string, ...string[]];
  variant?: 'gradient' | 'solid';
  solidColor?: string;
  step?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

const PLATED_KNOB_WIDTH = 22;
const PLATED_KNOB_HEIGHT = 26;
const PLATED_TRACK_HEIGHT = 16;
// iOS drops touches on a view below 0.01 alpha, so the native slider cannot be fully transparent.
const TOUCH_LAYER_OPACITY = 0.02;

function PlatedSlider({
  value,
  min,
  max,
  onChange,
  useGradient = true,
  gradientColors,
  variant = 'solid',
  solidColor,
  step = 1,
  className,
  style,
  accessibilityLabel,
}: SliderProps) {
  const theme = useTheme();
  const [containerWidth, setContainerWidth] = useState(0);
  const skin = usePlatedSkin();
  const fill = solidColor || skin.tones.primary.fill;
  const progress = max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;
  const knobOuterWidth = PLATED_KNOB_WIDTH + skin.plateOffset.sm;
  const percent = `${progress * 100}%` as const;

  return (
    <View
      className={
        className ? `h-10 w-full justify-center ${className}` : 'h-10 w-full justify-center'
      }
      style={style}
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      <View
        pointerEvents="none"
        className="absolute left-0 right-0 overflow-hidden rounded-tag"
        style={{
          height: PLATED_TRACK_HEIGHT,
          borderWidth: skin.outline.regular,
          borderColor: skin.tones.dark.outline,
          backgroundColor: skin.tones.dark.fill,
        }}
        testID="slider-track"
      >
        <View className="h-full overflow-hidden" style={{ width: percent }}>
          {variant === 'gradient' && useGradient && containerWidth > 0 ? (
            <GradientFill
              colors={gradientColors || theme.colors.gradients.progress}
              style={{ width: containerWidth, height: '100%' }}
            />
          ) : (
            <View className="h-full" style={{ backgroundColor: fill }} />
          )}
        </View>
      </View>

      <View
        pointerEvents="none"
        className="absolute"
        style={{ left: percent, marginLeft: -progress * knobOuterWidth }}
        testID="slider-knob"
      >
        <SkinSurface
          tone="yellow"
          plate="sm"
          outline="regular"
          tier="rect"
          radius={theme.borderRadius.tag}
          faceStyle={{ width: PLATED_KNOB_WIDTH, height: PLATED_KNOB_HEIGHT }}
        />
      </View>

      <SliderComponent
        accessibilityLabel={accessibilityLabel}
        style={{ width: '100%', height: theme.size['10'], opacity: TOUCH_LAYER_OPACITY }}
        value={value}
        minimumValue={min}
        maximumValue={max}
        onValueChange={(next: number) => {
          if (next !== value) {
            onChange(next);
          }
        }}
        minimumTrackTintColor="transparent"
        maximumTrackTintColor="transparent"
        thumbTintColor="transparent"
        step={step}
      />
    </View>
  );
}

export const Slider = overridable('Slider', PlatedSlider);
