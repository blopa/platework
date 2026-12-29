import { ChevronRight } from 'lucide-react-native';
import { cloneElement, isValidElement, type ReactElement, type ReactNode, useContext } from 'react';
import { Pressable, type PressableProps, Text, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useIsCramped } from '../hooks/useIsCramped';
import { useMeasuredWidth } from '../hooks/useMeasuredWidth';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { usePressRipple } from '../hooks/usePressRipple';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';
import { Sticker } from '../skin/Sticker';
import { usePressTravel } from '../skin/usePressTravel';
import type { Theme } from '../theme/createTheme';
import { tiltFor, type ToneName } from '../theme/skin';
import { insetWidth, layoutIconRow } from '../utils/fitText';
import type { PressRippleProps } from '../utils/pressRipple';
import { ListGroupContext } from './ListGroup';

const MIN_TITLE_SIZE = 14;
const STICKER_SIZE = 36;
const CHIP_SIZE = 28;
const ROW_MIN_HEIGHT = 72;
const PLATED_SUBTITLE_LINES = 2;
const STICKER_TONES: ToneName[] = ['primary', 'cyan', 'pink', 'orange', 'lilac'];

export type SettingsCardProps = {
  icon: ReactNode;
  title: string;
  subtitle: string;
  subtitleLines?: number;
  onPress: () => void;
  rightIcon?: ReactNode;
  titleColor?: string;
};

export type SettingsRowLayout = { icon: number; trailing: number; gap: number; padding: number };

export function useSettingsRow(theme: Theme, title: string, row: SettingsRowLayout) {
  const cramped = useIsCramped();
  const { width: rowWidth, fontScale, onLayout } = useMeasuredWidth();
  const { gap, padding: rowPadding } = row;
  const { showIcon, fontSize } = layoutIconRow([title], insetWidth(rowWidth, rowPadding), {
    fontSize: theme.typography.fontSize.base,
    minSize: MIN_TITLE_SIZE,
    iconRoom: row.icon + gap,
    trailingRoom: row.trailing + gap,
    dropIcon: cramped,
    fontScale,
  });

  return { gap, rowPadding, showIcon, fontSize, onLayout };
}

export function withIconStyle(icon: ReactNode, size: number, color: string): ReactNode {
  return isValidElement(icon)
    ? cloneElement(icon as ReactElement<{ size?: number; color?: string }>, { size, color })
    : icon;
}

export function settingsPressProps(
  { title, subtitle, onPress }: Pick<SettingsCardProps, 'title' | 'subtitle' | 'onPress'>,
  ripple: PressRippleProps
): PressableProps {
  return {
    accessibilityRole: 'button',
    accessibilityLabel: title,
    accessibilityHint: subtitle,
    onPress,
    ...ripple,
  };
}

export function SettingsRowText({
  title,
  subtitle,
  titleSize,
  titleColor,
  subtitleLines,
  gap,
}: {
  title: string;
  subtitle: string;
  titleSize: number;
  titleColor?: string;
  subtitleLines: number;
  gap?: number;
}) {
  const theme = useTheme();

  return (
    <View style={{ flex: 1, flexShrink: 1, gap, minWidth: 0 }}>
      <Text
        style={{
          fontSize: titleSize,
          fontWeight: theme.typography.fontWeight.semibold,
          color: titleColor || theme.colors.text.primary,
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          fontSize: theme.typography.fontSize.sm,
          color: theme.colors.text.secondary,
        }}
        numberOfLines={subtitleLines}
      >
        {subtitle}
      </Text>
    </View>
  );
}

function PlatedSettingsCard({
  icon,
  title,
  subtitle,
  subtitleLines = 1,
  onPress,
  rightIcon,
  titleColor,
}: SettingsCardProps) {
  const press = usePressTravel();
  const { index } = useContext(ListGroupContext);
  const theme = useTheme();
  const { iconSize, colors } = theme;
  const ripple = usePressRipple('neutral', { delayed: false });
  const skin = usePlatedSkin();
  const plate = skin.plateOffset.sm;
  const { gap, rowPadding, showIcon, fontSize, onLayout } = useSettingsRow(theme, title, {
    icon: STICKER_SIZE + plate,
    trailing: CHIP_SIZE + plate,
    gap: theme.spacing.gap.base,
    padding: theme.spacing.padding.lg,
  });
  const tone = STICKER_TONES[index % STICKER_TONES.length];
  const tilt = tiltFor(index);

  return (
    <Pressable
      {...settingsPressProps({ title, subtitle, onPress }, ripple)}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
      onLayout={onLayout}
    >
      {({ pressed }) => (
        <View
          style={{
            alignItems: 'center',
            backgroundColor: pressed ? colors.background.ink10 : undefined,
            flexDirection: 'row',
            gap,
            minHeight: ROW_MIN_HEIGHT,
            paddingHorizontal: rowPadding,
            paddingVertical: theme.spacing.padding.base,
          }}
        >
          {showIcon ? (
            <Sticker size={STICKER_SIZE} tone={tone} tilt={tilt}>
              {(ink) => withIconStyle(icon, iconSize.md, ink)}
            </Sticker>
          ) : null}
          <SettingsRowText
            title={title}
            subtitle={subtitle}
            titleSize={fontSize}
            titleColor={titleColor}
            subtitleLines={Math.max(subtitleLines, PLATED_SUBTITLE_LINES)}
            gap={theme.spacing.gap.xs}
          />
          {rightIcon === undefined ? (
            <SkinSurface
              tone="yellow"
              plate="sm"
              outline="regular"
              tier="rect"
              radius={theme.borderRadius.inner}
              press={press.progress}
              faceStyle={{
                alignItems: 'center',
                height: CHIP_SIZE,
                justifyContent: 'center',
                width: CHIP_SIZE,
              }}
            >
              <ChevronRight size={iconSize.md} color={skin.tones.yellow.ink} strokeWidth={3} />
            </SkinSurface>
          ) : (
            rightIcon
          )}
        </View>
      )}
    </Pressable>
  );
}

export const SettingsCard = overridable('SettingsCard', PlatedSettingsCard);
