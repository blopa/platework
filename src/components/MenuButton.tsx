import classNames from 'classnames';
import { LucideIcon, MoreVertical } from 'lucide-react-native';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { useTheme } from '../hooks/useTheme';
import { Theme } from '../theme/createTheme';
import { isOverflowMenuIcon, PlatedOverflowMenuKey } from './PlatedOverflowMenuKey';

export type MenuButtonSize = 'sm' | 'md' | 'lg';

export type MenuButtonProps = {
  onPress?: () => void;
  icon?: LucideIcon;
  size?: MenuButtonSize;
  color?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel: string;
  testID?: string;
};

export const getMenuButtonSizeConfig = (theme: Theme) => {
  return {
    sm: {
      iconSize: theme.iconSize.sm,
      touchableSize: 'h-8 w-8',
      padding: 'p-1',
    },
    md: {
      iconSize: theme.iconSize.md,
      touchableSize: 'h-8 w-8',
      padding: 'p-1.5',
    },
    lg: {
      iconSize: theme.iconSize.lg,
      touchableSize: 'h-12 w-12',
      padding: 'p-2',
    },
  };
};

function PlatedMenuButton({
  onPress,
  icon: Icon = MoreVertical,
  size = 'md',
  color,
  className = '',
  style,
  accessibilityLabel,
  testID,
}: MenuButtonProps) {
  const theme = useTheme();
  const sizeConfig = getMenuButtonSizeConfig(theme);
  const config = sizeConfig[size];

  if (isOverflowMenuIcon(Icon)) {
    return (
      <PlatedOverflowMenuKey
        icon={Icon}
        className={classNames('items-center justify-center', config.touchableSize, className)}
        onPress={onPress}
        style={style}
        hitSlop={12}
        accessibilityLabel={accessibilityLabel}
        testID={testID}
      />
    );
  }

  const iconColor = color || theme.colors.text.secondary;

  return (
    <Pressable
      className={classNames(
        'items-center justify-center',
        config.touchableSize,
        config.padding,
        className
      )}
      onPress={onPress}
      style={style}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
    >
      <Icon size={config.iconSize} color={iconColor} />
    </Pressable>
  );
}

export const MenuButton = overridable('MenuButton', PlatedMenuButton);
