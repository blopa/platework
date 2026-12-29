import { AlertCircle } from 'lucide-react-native';
import { useState } from 'react';
import { PanResponder, Pressable, type StyleProp, Text, View, type ViewStyle } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';
import { DECORATIVE_SVG_PROPS } from '../utils/decorativeSvgProps';

export type SnackbarMessage = {
  id: number;
  type: 'success' | 'error';
  message: string;
  subtitle?: string;
  action?: string;
  onAction?: () => void;
  secondaryAction?: string;
  onSecondaryAction?: () => void;
  onPress?: () => void;
};

export type SnackbarProps = {
  snackbar: SnackbarMessage;
  onDismiss: (id: number) => void;
};

export type SnackbarBodyProps = {
  snackbar: SnackbarMessage;
  onAction: (callback?: () => void) => void;
};

export type SnackbarContentProps = SnackbarBodyProps & {
  colors: { text: string; textSecondary: string; action: string };
  underlined?: boolean;
  className: string;
  style?: StyleProp<ViewStyle>;
};

const SWIPE_DISMISS_DISTANCE = 100;
const SWIPE_FADE_DISTANCE = 200;
const SWIPE_EXIT_OFFSET = 400;
const SWIPE_BACK_SPRING = { damping: 22, mass: 1, stiffness: 230 };

export function SnackbarContent({
  snackbar,
  onAction,
  colors,
  underlined = false,
  className,
  style,
}: SnackbarContentProps) {
  const theme = useTheme();
  const isError = snackbar.type === 'error';

  return (
    <View role={isError ? 'alert' : 'status'} className={className} style={style}>
      {isError ? (
        <AlertCircle size={theme.iconSize.md} color={colors.text} {...DECORATIVE_SVG_PROPS} />
      ) : null}

      <Pressable
        className="min-w-0 flex-1 py-2"
        accessibilityRole={snackbar.onPress ? 'button' : undefined}
        disabled={!snackbar.onPress}
        onPress={() => onAction(snackbar.onPress)}
      >
        <Text className="text-sm font-medium" style={{ color: colors.text }}>
          {snackbar.message}
        </Text>
        {snackbar.subtitle ? (
          <Text className="mt-0.5 text-sm" style={{ color: colors.textSecondary }}>
            {snackbar.subtitle}
          </Text>
        ) : null}
      </Pressable>

      {snackbar.secondaryAction || snackbar.action ? (
        <View className="flex-shrink-0 flex-row flex-wrap items-center justify-end">
          {snackbar.secondaryAction ? (
            <SnackbarAction
              label={snackbar.secondaryAction}
              color={colors.textSecondary}
              onPress={() => onAction(snackbar.onSecondaryAction)}
            />
          ) : null}
          {snackbar.action ? (
            <SnackbarAction
              label={snackbar.action}
              color={colors.action}
              underlined={underlined}
              onPress={() => onAction(snackbar.onAction)}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

function SnackbarAction({
  label,
  color,
  onPress,
  underlined = false,
}: {
  label: string;
  color: string;
  underlined?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="min-h-11 justify-center rounded-control px-3"
    >
      <Text
        className="text-sm font-semibold"
        style={{ color, textDecorationLine: underlined ? 'underline' : undefined }}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function PlatedSnackbarBody({ snackbar, onAction }: SnackbarBodyProps) {
  const { ink } = usePlatedSkin().tones.yellow;

  return (
    <SkinSurface
      tone="yellow"
      plate="sm"
      outline="regular"
      style={{ marginHorizontal: 16, marginBottom: 12 }}
    >
      <SnackbarContent
        snackbar={snackbar}
        onAction={onAction}
        colors={{ text: ink, textSecondary: ink, action: ink }}
        underlined
        className="min-h-12 flex-row items-center gap-3 py-1.5 pl-4 pr-2"
      />
    </SkinSurface>
  );
}

const SnackbarBody = overridable('Snackbar.Body', PlatedSnackbarBody);

export function Snackbar({ snackbar, onDismiss }: SnackbarProps) {
  const offsetX = useSharedValue(0);
  const swipeStyle = useAnimatedStyle(() => ({
    opacity: 1 - Math.min(1, Math.abs(offsetX.get()) / SWIPE_FADE_DISTANCE),
    transform: [{ translateX: offsetX.get() }],
  }));
  const [panResponder] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dx) > 5,
      onPanResponderMove: (_, gestureState) => {
        offsetX.set(gestureState.dx);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (Math.abs(gestureState.dx) <= SWIPE_DISMISS_DISTANCE) {
          offsetX.set(withSpring(0, SWIPE_BACK_SPRING));
          return;
        }

        const { id } = snackbar;
        offsetX.set(
          withTiming(Math.sign(gestureState.dx) * SWIPE_EXIT_OFFSET, { duration: 200 }, () => {
            runOnJS(onDismiss)(id);
          })
        );
      },
    })
  );

  const handleActionPress = (callback?: () => void) => {
    callback?.();
    onDismiss(snackbar.id);
  };

  return (
    <Animated.View {...panResponder.panHandlers} style={swipeStyle}>
      <SnackbarBody snackbar={snackbar} onAction={handleActionPress} />
    </Animated.View>
  );
}
