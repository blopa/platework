import { useWindowDimensions } from 'react-native';

import {
  centerButtonDiameter,
  isSmallCenterButtonScreen,
  type NavBarCenterButtonProps,
  NavBarCenterPressable,
} from '../components/NavBarCenterButton';
import { useTheme } from '../hooks/useTheme';
import { addOpacityToHex } from '../theme/createTheme';

export function FlatNavBarCenterButton(props: NavBarCenterButtonProps) {
  const { icon: Icon, unavailable = false, active, offsetX = 0, offsetY = 0 } = props;
  const theme = useTheme();
  const { width: screenWidth } = useWindowDimensions();
  const isSmallScreen = isSmallCenterButtonScreen(screenWidth);
  const diameter = centerButtonDiameter(screenWidth);

  return (
    <NavBarCenterPressable
      {...props}
      widthStyle={isSmallScreen ? { width: '20%' } : { flex: 1 }}
      circleClassName="items-center justify-center rounded-full"
      circleStyle={[
        {
          width: diameter,
          height: diameter,
          transform: [{ translateX: offsetX }, { translateY: offsetY }],
          backgroundColor: active
            ? theme.colors.accent.primary
            : addOpacityToHex(theme.colors.accent.primary, unavailable ? 0.35 : 0.8),
        },
      ]}
    >
      <Icon
        size={isSmallScreen ? theme.iconSize.md : theme.iconSize.xl}
        color={theme.colors.background.card}
        strokeWidth={theme.strokeWidth.medium}
      />
    </NavBarCenterPressable>
  );
}
