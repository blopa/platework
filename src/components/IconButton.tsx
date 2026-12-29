import type { LucideIcon } from 'lucide-react-native';
import { type AccessibilityState, Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { usePressRipple } from '../hooks/usePressRipple';
import { useTheme } from '../hooks/useTheme';
import { PlatedKey } from '../skin/PlatedKey';
import { isChevronIcon } from './ChevronIndicator';
import { isOverflowMenuIcon, PlatedOverflowMenuKey } from './PlatedOverflowMenuKey';

export type IconButtonSize = 'sm' | 'md' | 'lg';

export type IconButtonVariant = 'filled' | 'elevated' | 'ghost' | 'header' | 'media';

type IconButtonInk =
  | { variant: 'header'; flatInk?: string; color?: never }
  | { variant?: Exclude<IconButtonVariant, 'header'>; color?: string; flatInk?: never };

export type IconButtonProps = IconButtonInk & {
  icon: LucideIcon;
  accessibilityLabel: string;
  accessibilityHint?: string;
  onPress?: () => void;
  size?: IconButtonSize;
  disabled?: boolean;
  filled?: boolean;
  accessibilityState?: AccessibilityState;
  testID?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export const ICON_BUTTON_SIZE = {
  sm: { box: 'h-9 w-9', side: 36, icon: 'sm', hitSlop: 4 },
  md: { box: 'h-11 w-11', side: 44, icon: 'md', hitSlop: 0 },
  lg: { box: 'h-12 w-12', side: 48, icon: 'lg', hitSlop: 0 },
} as const;

function PlatedIconButton({
  icon: Icon,
  accessibilityLabel,
  accessibilityHint,
  onPress,
  size = 'md',
  variant = 'filled',
  disabled = false,
  color,
  filled = false,
  accessibilityState,
  testID,
  className,
  style,
}: IconButtonProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const ripple = usePressRipple('neutral');
  const config = ICON_BUTTON_SIZE[size];

  if (isOverflowMenuIcon(Icon)) {
    return (
      <PlatedOverflowMenuKey
        icon={Icon}
        className={`items-center justify-center ${config.box} ${className ?? ''}`}
        style={style}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ ...accessibilityState, disabled }}
        disabled={disabled}
        onPress={onPress}
        hitSlop={config.hitSlop}
        testID={testID}
      />
    );
  }

  if (variant === 'ghost' && !isChevronIcon(Icon)) {
    const ink = disabled ? theme.colors.text.tertiary : (color ?? theme.colors.text.primary);

    return (
      <Pressable
        {...ripple}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ ...accessibilityState, disabled }}
        disabled={disabled}
        onPress={onPress}
        hitSlop={config.hitSlop}
        testID={testID}
        className={`items-center justify-center overflow-hidden rounded-full active:opacity-70 ${config.box} ${className ?? ''}`}
        style={style}
      >
        <Icon size={theme.iconSize[config.icon]} color={ink} fill={filled ? ink : 'none'} />
      </Pressable>
    );
  }

  const compactChevron = variant === 'ghost' && isChevronIcon(Icon);

  return (
    <PlatedKey
      className={
        compactChevron ? `items-center justify-center ${config.box} ${className ?? ''}` : className
      }
      style={style}
      face={compactChevron ? 22 : config.side - skin.plateOffset.sm}
      tone={variant === 'media' ? 'paper' : 'dark'}
      radius={compactChevron ? 4 : theme.borderRadius.control}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ ...accessibilityState, disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={config.hitSlop}
      testID={testID}
    >
      {(ink) => {
        const iconColor = disabled ? ink : (color ?? ink);

        return (
          <Icon
            size={compactChevron ? 16 : theme.iconSize[config.icon]}
            color={iconColor}
            fill={filled ? iconColor : 'none'}
          />
        );
      }}
    </PlatedKey>
  );
}

export const IconButton = overridable('IconButton', PlatedIconButton);
