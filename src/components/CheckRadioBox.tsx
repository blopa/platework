import { Check } from 'lucide-react-native';
import { Pressable, type StyleProp, Text, View, type ViewStyle } from 'react-native';

import { useHaptics } from '../config/hooks';
import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';

export type CheckRadioBoxProps = {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  type?: 'checkbox' | 'radio';
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export type CheckBoxIndicatorProps = {
  checked: boolean;
  type?: 'checkbox' | 'radio';
  size?: 'sm' | 'md';
  accentFlat?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedCheckBoxIndicator({
  checked,
  type = 'checkbox',
  size = 'md',
  className,
  style,
}: CheckBoxIndicatorProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const indicatorColor = skin.tones.primary.ink;
  const sizeClass = size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';
  let radiusToken = theme.borderRadius.tag;
  if (type === 'radio') {
    radiusToken = theme.borderRadius.full;
  } else if (size === 'sm') {
    radiusToken = theme.borderRadius.inner;
  }

  let indicator = null;
  if (checked) {
    indicator =
      type === 'checkbox' ? (
        <Check size={theme.iconSize.sm} color={indicatorColor} />
      ) : (
        <View className="h-3 w-3 rounded-full" style={{ backgroundColor: indicatorColor }} />
      );
  }

  return (
    <SkinSurface
      tone={checked ? 'primary' : 'dark'}
      plate="none"
      outline="regular"
      tier="rect"
      radius={radiusToken}
      className={className ? `${sizeClass} ${className}` : sizeClass}
      style={style}
      faceClassName="items-center justify-center"
    >
      {indicator}
    </SkinSurface>
  );
}

export const CheckBoxIndicator = overridable('CheckBoxIndicator', PlatedCheckBoxIndicator);

function PlatedCheckRadioBox({
  label,
  description,
  value,
  onValueChange,
  type = 'checkbox',
  className,
  style,
}: CheckRadioBoxProps) {
  const haptics = useHaptics();
  const baseClass = `flex-row gap-3 active:opacity-90 ${description ? 'items-start' : 'items-center'}`;

  return (
    <Pressable
      accessibilityRole={type}
      aria-checked={value}
      className={className ? `${baseClass} ${className}` : baseClass}
      style={style}
      onPress={() => {
        haptics.toggle(!value);
        onValueChange(!value);
      }}
    >
      <CheckBoxIndicator checked={value} type={type} />
      <View className="shrink gap-1">
        <Text className="text-sm font-medium text-text-primary">{label}</Text>
        {description ? <Text className="text-xs text-text-secondary">{description}</Text> : null}
      </View>
    </Pressable>
  );
}

export const CheckRadioBox = overridable('CheckRadioBox', PlatedCheckRadioBox);
