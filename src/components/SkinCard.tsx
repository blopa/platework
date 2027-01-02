import { Pressable, StyleSheet, type ViewStyle } from 'react-native';

import { SurfaceColorProvider } from '../context/SurfaceColorContext';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { FlexRules } from '../skin/FlexRules';
import { SkinSurface } from '../skin/SkinSurface';
import { usePressTravel } from '../skin/usePressTravel';
import { splitSkinStyle } from '../theme/skinBox';
import type { GenericCardProps } from './GenericCard';

const LONG_PRESS_DELAY_MS = 350;

export function SkinCard({
  children,
  onPress,
  onLongPress,
  selected = false,
  variant = 'flat',
  isPressable = false,
  accessibilityRole,
  accessibilityLabel,
  accessibilityActions,
  onAccessibilityAction,
  fill = false,
  containerStyle,
  decor,
  tone,
  className,
  style,
}: GenericCardProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const press = usePressTravel();
  const hero = variant === 'hero';
  const tonedBackground = tone ? skin.tones[tone].fill : skin.tones.dark.fill;
  const backgroundColor = hero ? theme.colors.colorfulCard.background : tonedBackground;
  const plate = variant === 'raised' ? 'md' : 'sm';
  const plateTone = hero ? 'pink' : undefined;
  const size: ViewStyle = fill ? { flex: 1 } : { width: '100%' };
  const mergedStyle = style ? [containerStyle, style] : containerStyle;
  const styles = splitSkinStyle(StyleSheet.flatten(mergedStyle) as ViewStyle | undefined);
  const surface = (
    <SkinSurface
      tone={tone ?? 'dark'}
      plate={hero ? 'lg' : plate}
      plateTone={selected ? 'primary' : plateTone}
      outline={hero ? 'strong' : 'regular'}
      tier="rect"
      radius={theme.borderRadius.card}
      press={isPressable ? press.progress : undefined}
      decor={hero ? decor : undefined}
      className={isPressable ? undefined : className}
      style={isPressable ? size : [size, styles.outer]}
      faceStyle={[{ backgroundColor, overflow: 'hidden' }, styles.inner]}
    >
      <SurfaceColorProvider color={backgroundColor}>{children}</SurfaceColorProvider>
    </SkinSurface>
  );

  if (isPressable) {
    return (
      <FlexRules mode="strict">
        <Pressable
          onPress={onPress}
          onLongPress={onLongPress}
          delayLongPress={LONG_PRESS_DELAY_MS}
          onPressIn={press.onPressIn}
          onPressOut={press.onPressOut}
          accessibilityRole={accessibilityRole}
          accessibilityLabel={accessibilityLabel}
          accessibilityActions={accessibilityActions}
          onAccessibilityAction={onAccessibilityAction}
          accessibilityState={onLongPress ? { selected } : undefined}
          className={className}
          style={[size, styles.outer]}
        >
          {surface}
        </Pressable>
      </FlexRules>
    );
  }

  return surface;
}
