import SliderComponent from '@react-native-community/slider';
import { useState } from 'react';
import { View } from 'react-native';

import { GradientFill } from '../components/GradientFill';
import type { SliderProps } from '../components/Slider';
import { useTheme } from '../hooks/useTheme';

export function FlatSlider({
  value,
  min,
  max,
  onChange,
  trackColor,
  thumbColor,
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

  const handleValueChange = (val: number) => {
    if (val !== value) {
      onChange(val);
    }
  };

  const solidFill = solidColor || theme.colors.accent.primary;
  const solidTrack = trackColor || theme.colors.background.ink10;
  const solidThumb = thumbColor || theme.colors.background.alwaysWhite;
  const thumbRadius = theme.spacing.padding.md;
  const progress = (value - min) / (max - min);
  const effectiveTrackWidth = Math.max(0, containerWidth - thumbRadius * 2);
  const fillWidth = thumbRadius + effectiveTrackWidth * progress;

  return (
    <View
      className={
        className ? `h-10 w-full justify-center ${className}` : 'h-10 w-full justify-center'
      }
      style={style}
      onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
    >
      {variant === 'gradient' ? (
        <View
          className="absolute left-0.5 right-0.5 h-1.5 rounded-full"
          style={{ backgroundColor: trackColor || theme.colors.background.ink10 }}
        />
      ) : null}

      {variant === 'gradient' && useGradient && containerWidth > 0 ? (
        <View
          className="absolute left-0.5 h-1.5 overflow-hidden rounded-full"
          style={{ width: fillWidth }}
        >
          <GradientFill
            colors={gradientColors || theme.colors.gradients.progress}
            style={{ width: containerWidth, height: '100%' }}
          />
        </View>
      ) : null}

      <SliderComponent
        accessibilityLabel={accessibilityLabel}
        style={{
          width: '100%',
          height: theme.size['10'],
          zIndex: variant === 'gradient' ? theme.zIndex.aboveBase : theme.zIndex.base,
        }}
        value={value}
        minimumValue={min}
        maximumValue={max}
        onValueChange={handleValueChange}
        minimumTrackTintColor={variant === 'solid' ? solidFill : 'transparent'}
        maximumTrackTintColor={variant === 'solid' ? solidTrack : 'transparent'}
        thumbTintColor={solidThumb}
        step={step}
      />
    </View>
  );
}
