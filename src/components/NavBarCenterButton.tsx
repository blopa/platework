import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import {
  type AccessibilityActionEvent,
  type AccessibilityActionInfo,
  type GestureResponderEvent,
  type LayoutChangeEvent,
  Platform,
  Pressable,
  type StyleProp,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';
import { usePressTravel } from '../skin/usePressTravel';

const KEEP_TOUCH = { top: 4000, bottom: 4000, left: 4000, right: 4000 };

/**
 * react-native-web reports press-in 50 ms late and not at all for a shorter click, which would lose
 * the tap that sends a locked recording. Native Pressable reports it at once and ignores this.
 */
const WEB_PRESS_AT_ONCE = Platform.OS === 'web' ? { delayPressIn: 0 } : null;

export const isSmallCenterButtonScreen = (screenWidth: number) => screenWidth < 350;

export const centerButtonDiameter = (screenWidth: number) =>
  isSmallCenterButtonScreen(screenWidth) ? screenWidth * 0.2 : 80;

export type NavBarCenterButtonProps = {
  icon: LucideIcon;
  accessibilityLabel: string;
  accessibilityHint?: string;
  unavailable?: boolean;
  active: boolean;
  onPress?: () => void;
  onPressIn?: (event: GestureResponderEvent) => void;
  onPressOut?: (event: GestureResponderEvent) => void;
  /**
   * The held finger's moves. Passing it makes the button keep the touch however far the finger
   * goes, instead of releasing once it leaves the button.
   */
  onPressMove?: (event: GestureResponderEvent) => void;
  offsetX?: number;
  offsetY?: number;
  accessibilityActions?: AccessibilityActionInfo[];
  onAccessibilityAction?: (event: AccessibilityActionEvent) => void;
  /** On the web, a handler here keeps a long touch from opening the browser's context menu. */
  onLongPress?: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
};

type NavBarCenterPressableProps = NavBarCenterButtonProps & {
  widthStyle: ViewStyle;
  circleClassName?: string;
  circleStyle: StyleProp<ViewStyle>;
  children: ReactNode;
};

export function NavBarCenterPressable({
  accessibilityLabel,
  accessibilityHint,
  unavailable = false,
  onPress,
  onPressIn,
  onPressOut,
  onPressMove,
  accessibilityActions,
  onAccessibilityAction,
  onLongPress,
  onLayout,
  widthStyle,
  circleClassName,
  circleStyle,
  children,
}: NavBarCenterPressableProps) {
  const followsFinger = onPressMove !== undefined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={unavailable ? { disabled: true } : undefined}
      accessibilityActions={accessibilityActions}
      onAccessibilityAction={onAccessibilityAction}
      // `select-none`: a held button must not select text on the web.
      className="z-10 select-none items-center justify-center gap-1"
      style={[
        widthStyle,
        // Without it a browser scrolls (or pulls to refresh) under a sliding finger.
        followsFinger && Platform.OS === 'web' ? ({ touchAction: 'none' } as object) : null,
      ]}
      pressRetentionOffset={followsFinger ? KEEP_TOUCH : undefined}
      cancelable={!followsFinger}
      onPressMove={onPressMove}
      {...(followsFinger ? WEB_PRESS_AT_ONCE : null)}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onLayout={onLayout}
    >
      <View
        // React Native drops the rest of a touch whose target view is removed, and the icon is
        // replaced under a held finger, so the circle takes the touch instead of the icon.
        pointerEvents="box-only"
        className={circleClassName}
        style={circleStyle}
      >
        {children}
      </View>
    </Pressable>
  );
}

function PlatedNavBarCenterButton(props: NavBarCenterButtonProps) {
  const {
    icon: Icon,
    unavailable = false,
    active,
    onPressIn,
    onPressOut,
    offsetX = 0,
    offsetY = 0,
  } = props;
  const theme = useTheme();
  const skin = usePlatedSkin();
  const { width } = useWindowDimensions();
  const diameter = centerButtonDiameter(width);
  const travel = usePressTravel();
  const tone = active ? 'pink' : 'yellow';

  return (
    <NavBarCenterPressable
      {...props}
      widthStyle={{ width: diameter }}
      onPressIn={(event) => {
        travel.onPressIn();
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        travel.onPressOut();
        onPressOut?.(event);
      }}
      circleStyle={{ transform: [{ translateX: offsetX }, { translateY: offsetY }] }}
    >
      <SkinSurface
        tone={tone}
        plate="md"
        outline="strong"
        radius={diameter / 2}
        press={travel.progress}
        style={{ width: diameter, height: diameter }}
        faceStyle={{
          alignItems: 'center',
          justifyContent: 'center',
          opacity: unavailable ? 0.6 : 1,
        }}
      >
        <Icon
          size={isSmallCenterButtonScreen(width) ? theme.iconSize.md : theme.iconSize.xl}
          color={skin.tones[tone].ink}
          strokeWidth={theme.strokeWidth.medium}
        />
      </SkinSurface>
    </NavBarCenterPressable>
  );
}

export const NavBarCenterButton = overridable('NavBarCenterButton', PlatedNavBarCenterButton);
