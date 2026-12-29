import type { ComponentType } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useHaptics } from '../config/hooks';
import { overridable } from '../config/overridable';
import { useMeasuredWidth } from '../hooks/useMeasuredWidth';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { PlateSlot, SkinSurface } from '../skin/SkinSurface';
import { MAX_CHROME_FONT_SCALE } from '../theme/fontScale';
import { fitLabelFontSize, insetWidth, WORD_GLYPH_RATIO } from '../utils/fitText';

const ACTIVE_CHIP_MIN_WIDTH = 62;
const PLATED_CHIP_PADDING = 1;
const PLATED_LABEL_SIZE = 12;
const PLATED_LABEL_MIN_SIZE = 9;

export type NavBarItemIconType = ComponentType<{
  size: number;
  color: string;
  strokeWidth: number;
}>;

export type NavBarItemProps = {
  icon: NavBarItemIconType;
  label: string;
  active: boolean;
  onPress: () => void;
  onPressIn?: () => void;
  badge?: boolean;
  accessibilityLabel?: string;
};

export function NavBarItemIcon({
  icon: Icon,
  active,
  activeColor,
  inactiveColor,
}: {
  icon: NavBarItemIconType;
  active: boolean;
  activeColor: string;
  inactiveColor: string;
}) {
  const theme = useTheme();

  return (
    <Icon
      size={theme.iconSize.md}
      color={active ? activeColor : inactiveColor}
      strokeWidth={active ? theme.strokeWidth.medium : theme.borderWidth.medium}
    />
  );
}

function PlatedNavBarItem(props: NavBarItemProps) {
  const { colors } = useTheme();
  const skin = usePlatedSkin();
  const { width, fontScale, onLayout } = useMeasuredWidth();
  const faceRoom = width === null ? null : width - skin.plateOffset.sm;
  const labelRoom = insetWidth(faceRoom, skin.outline.regular);
  const fontSize = fitLabelFontSize(props.label, labelRoom, {
    maxSize: PLATED_LABEL_SIZE,
    minSize: PLATED_LABEL_MIN_SIZE,
    fontScale: Math.min(fontScale, MAX_CHROME_FONT_SCALE),
    glyphWidthRatio: WORD_GLYPH_RATIO,
  });

  const content = (
    <>
      <View className="relative items-center justify-center">
        <NavBarItemIcon
          icon={props.icon}
          active={props.active}
          activeColor={skin.tones.primary.ink}
          inactiveColor={colors.text.secondary}
        />
        {props.badge ? (
          <View
            className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-accent-primary"
            style={{ borderWidth: skin.outline.regular, borderColor: skin.outlineColor }}
            accessible={false}
          />
        ) : null}
      </View>
      <Text
        maxFontSizeMultiplier={MAX_CHROME_FONT_SCALE}
        numberOfLines={1}
        className="max-w-full text-center text-xs font-medium"
        style={{ color: props.active ? skin.tones.primary.ink : colors.text.secondary, fontSize }}
      >
        {props.label}
      </Text>
    </>
  );
  const faceStyle = {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingHorizontal: PLATED_CHIP_PADDING,
    paddingVertical: 7,
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      accessibilityState={{ selected: props.active }}
      className="min-w-0 flex-1 items-center justify-center active:opacity-70"
      style={{ minHeight: 44 }}
      onLayout={onLayout}
      onPress={props.onPress}
      onPressIn={props.onPressIn}
    >
      {props.active ? (
        <SkinSurface
          tone="primary"
          plate="sm"
          outline="regular"
          style={{ maxWidth: '100%' }}
          faceStyle={[
            faceStyle,
            { minWidth: Math.min(ACTIVE_CHIP_MIN_WIDTH, faceRoom ?? ACTIVE_CHIP_MIN_WIDTH) },
          ]}
        >
          {content}
        </SkinSurface>
      ) : (
        <PlateSlot reserve="sm" style={{ maxWidth: '100%' }}>
          <View
            style={{
              ...faceStyle,
              borderTopWidth: skin.outline.regular,
              borderBottomWidth: skin.outline.regular,
              borderLeftWidth: 0,
              borderRightWidth: 0,
              borderColor: 'transparent',
              paddingHorizontal: 0,
            }}
          >
            {content}
          </View>
        </PlateSlot>
      )}
    </Pressable>
  );
}

const NavBarItemSlot = overridable('NavBarItem', PlatedNavBarItem);

export function NavBarItem(props: NavBarItemProps) {
  const { selection } = useHaptics();
  const onPress = () => {
    selection();
    props.onPress();
  };

  return <NavBarItemSlot {...props} onPress={onPress} />;
}
