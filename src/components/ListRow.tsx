import { CheckCircle2, ChevronRight, Circle } from 'lucide-react-native';
import { type ComponentProps, type ComponentType, type ReactNode, useContext } from 'react';
import { Pressable, type StyleProp, Text, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { useIsCramped } from '../hooks/useIsCramped';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { usePressRipple } from '../hooks/usePressRipple';
import { useTheme } from '../hooks/useTheme';
import { PlatedOptionIndicator } from '../skin/PlatedOptionRow';
import { SkinPressable } from '../skin/SkinBox';
import { Sticker } from '../skin/Sticker';
import type { ToneName } from '../theme/skin';
import type { SkinBoxTone } from '../theme/skinBox';
import { ChevronIndicator } from './ChevronIndicator';
import { ListGroupContext } from './ListGroup';

export type ListRowVariant = 'card' | 'filled' | 'grouped';

export type ListRowProps = {
  title: string;
  onPress?: () => void;
  subtitle?: string;
  overline?: string;
  icon?: ComponentType<{ size: number; color: string }>;
  iconColor?: string;
  leading?: ReactNode;
  titleColor?: string;
  value?: string;
  trailing?: ReactNode | null;
  variant?: ListRowVariant;
  selected?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  testID?: string;
  stickerTone?: ToneName;
  stickerTilt?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedListRow({
  title,
  onPress,
  subtitle,
  overline,
  icon: Icon,
  iconColor,
  leading,
  titleColor,
  value,
  trailing,
  variant = 'filled',
  selected,
  disabled = false,
  accessibilityLabel,
  testID,
  stickerTone,
  stickerTilt,
  className,
  style,
}: ListRowProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const displayFont = useDisplayFont();
  const cramped = useIsCramped();
  const ripple = usePressRipple();
  const isChoice = selected !== undefined;
  const isGrouped = variant === 'grouped';
  const { flush } = useContext(ListGroupContext);
  const boxed = !isGrouped;
  const picked = isGrouped && selected === true;
  const tone: SkinBoxTone = selected ? 'primary' : 'neutral';
  const pickedFill = picked ? skin.tones.primary.fill : null;
  const skinInk = selected ? skin.tones.primary.ink : null;
  const accent = skinInk ?? theme.colors.accent.primary;
  const faint = skinInk ?? theme.colors.text.tertiary;
  const choiceTone: ToneName = selected ? 'yellow' : 'dark';
  const resolvedStickerTone = isGrouped && isChoice ? choiceTone : (stickerTone ?? 'primary');

  let surface = 'rounded-control bg-bg-tint';
  if (variant === 'card') {
    surface = 'rounded-control border border-border-light bg-bg-card';
  } else if (isGrouped) {
    surface = '';
  }

  let choiceBorder = '';
  if (isChoice && !isGrouped) {
    choiceBorder = selected ? 'border-2 border-accent-primary' : 'border-2 border-transparent';
  }

  let defaultTrailing: ReactNode = (
    <ChevronIndicator compact icon={ChevronRight} size={theme.iconSize.sm} color={faint} />
  );
  if (picked) {
    defaultTrailing = <PlatedOptionIndicator selected round />;
  } else if (isChoice && isGrouped) {
    defaultTrailing = null;
  } else if (isChoice) {
    defaultTrailing = selected ? (
      <CheckCircle2 size={theme.iconSize.md} color={accent} />
    ) : (
      <Circle size={theme.iconSize.md} color={faint} />
    );
  }

  const titleInk = skinInk ?? titleColor;
  const titleStyle = titleInk ? { color: titleInk } : undefined;
  const leadingIconColor =
    skinInk ??
    iconColor ??
    (isGrouped && !picked ? theme.colors.text.secondary : theme.colors.accent.primary);

  let rowStyle = style;
  if (pickedFill) {
    const fill = { backgroundColor: pickedFill };
    rowStyle = style ? [fill, style] : fill;
  }

  const renderIcon = (ink: string) => (Icon ? <Icon size={theme.iconSize.md} color={ink} /> : null);

  const rowProps: ComponentProps<typeof Pressable> = {
    accessibilityRole: isChoice ? 'radio' : 'button',
    accessibilityLabel,
    accessibilityHint: subtitle,
    accessibilityState: isChoice ? { selected, disabled } : { disabled },
    disabled,
    onPress,
    testID,
    ...ripple,
    style: rowStyle,
    className: `flex-row items-center gap-3 py-3 ${
      flush && isGrouped ? 'min-h-14 px-6 active:bg-ink/5' : 'px-4 active:opacity-80'
    } ${isGrouped && !flush ? 'min-h-[52px]' : 'min-h-14'} ${surface} ${choiceBorder}${
      className ? ` ${className}` : ''
    }`,
  };

  let leadingIcon: ReactNode = null;
  if (Icon) {
    leadingIcon = cramped ? (
      renderIcon(leadingIconColor)
    ) : (
      <Sticker tone={resolvedStickerTone} tilt={stickerTilt ?? 0}>
        {renderIcon}
      </Sticker>
    );
  }

  const content = (
    <>
      {leading ?? leadingIcon}
      <View className="min-w-0 flex-1">
        {overline ? (
          <Text className="text-xs font-medium text-text-secondary">{overline}</Text>
        ) : null}
        <Text
          className={`text-base text-text-primary ${picked ? 'font-semibold' : 'font-medium'}`}
          style={variant === 'card' ? [displayFont, titleStyle] : titleStyle}
          numberOfLines={2}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text
            className="text-xs text-text-secondary"
            style={skinInk ? { color: skinInk } : undefined}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
      {value ? (
        <Text className="shrink-0 text-sm text-text-secondary" numberOfLines={1}>
          {value}
        </Text>
      ) : null}
      {trailing === undefined ? defaultTrailing : trailing}
    </>
  );

  return boxed ? (
    <SkinPressable {...(rowProps as ComponentProps<typeof SkinPressable>)} tone={tone}>
      {content}
    </SkinPressable>
  ) : (
    <Pressable {...rowProps}>{content}</Pressable>
  );
}

export const ListRow = overridable('ListRow', PlatedListRow);
