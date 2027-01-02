import { Pressable, View, type ViewStyle } from 'react-native';

import { resolveCardSurface } from '../components/cardSurface';
import type { GenericCardProps } from '../components/GenericCard';
import { SurfaceColorProvider } from '../context/SurfaceColorContext';
import { useTheme } from '../hooks/useTheme';

const LONG_PRESS_DELAY_MS = 350;

export function FlatGenericCard({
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
  className,
  style,
}: GenericCardProps) {
  const theme = useTheme();
  const surface = resolveCardSurface(variant, theme);

  const cardStyle: ViewStyle = {
    ...(fill ? { flex: 1 } : { width: '100%' }),
    overflow: 'hidden',
    borderRadius: surface.borderRadius,
    backgroundColor: surface.backgroundColor,
    borderColor: selected ? theme.colors.accent.primary : surface.borderColor,
    borderWidth: surface.borderWidth,
  };

  const content = (
    <SurfaceColorProvider color={surface.backgroundColor}>{children}</SurfaceColorProvider>
  );
  const resolvedStyle = style ? [cardStyle, containerStyle, style] : [cardStyle, containerStyle];

  if (isPressable) {
    return (
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        delayLongPress={LONG_PRESS_DELAY_MS}
        accessibilityRole={accessibilityRole}
        accessibilityLabel={accessibilityLabel}
        accessibilityActions={accessibilityActions}
        onAccessibilityAction={onAccessibilityAction}
        accessibilityState={onLongPress ? { selected } : undefined}
        className={className ? `active:opacity-85 ${className}` : 'active:opacity-85'}
        style={resolvedStyle}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View className={className} style={resolvedStyle}>
      {content}
    </View>
  );
}
