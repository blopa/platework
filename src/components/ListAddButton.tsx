import { Plus } from 'lucide-react-native';
import { Pressable, type StyleProp, Text, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';
import { Sticker } from '../skin/Sticker';
import { usePressTravel } from '../skin/usePressTravel';
import { MAX_CHROME_FONT_SCALE } from '../theme/fontScale';
import { getButtonMetrics } from './buttonMetrics';

export type ListAddButtonProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  testID?: string;
  accessibilityLabel?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedListAddButton({
  label,
  onPress,
  disabled = false,
  testID,
  accessibilityLabel,
  className,
  style,
}: ListAddButtonProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const press = usePressTravel();
  const metrics = getButtonMetrics(theme).md;
  const ink = disabled ? theme.colors.text.primary30 : skin.tones.dark.ink;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
      disabled={disabled}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      className={className ? `w-full ${className}` : 'w-full'}
      style={style}
    >
      <SkinSurface
        tone="dark"
        plate="sm"
        plateTone={disabled ? undefined : 'yellow'}
        tier="rect"
        radius={metrics.borderRadius}
        press={press.progress}
        faceStyle={{
          alignItems: 'center',
          flexDirection: 'row',
          gap: theme.spacing.gap.sm,
          justifyContent: 'center',
          minHeight: metrics.minHeight,
          paddingHorizontal: metrics.paddingHorizontal,
          paddingVertical: metrics.paddingVertical,
        }}
      >
        {disabled ? (
          <Plus size={metrics.iconSize} color={ink} />
        ) : (
          <Sticker tone="primary" size={theme.iconSize.lg} tilt={-6}>
            {(plusInk) => <Plus size={theme.iconSize.sm} color={plusInk} strokeWidth={3.5} />}
          </Sticker>
        )}
        <Text
          maxFontSizeMultiplier={MAX_CHROME_FONT_SCALE}
          className="shrink text-center font-semibold"
          style={{ color: ink, fontSize: metrics.fontSize }}
        >
          {label}
        </Text>
      </SkinSurface>
    </Pressable>
  );
}

export const ListAddButton = overridable('ListAddButton', PlatedListAddButton);
