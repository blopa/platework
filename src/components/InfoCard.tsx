import { type LucideIcon, X } from 'lucide-react-native';
import { type ReactNode, useState } from 'react';
import { Pressable, Text, type TextStyle, View } from 'react-native';

import { useLabels } from '../config/hooks';
import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { useIsCramped } from '../hooks/useIsCramped';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';
import { Sticker } from '../skin/Sticker';
import { usePressTravel } from '../skin/usePressTravel';
import type { Theme } from '../theme/createTheme';
import type { ToneName } from '../theme/skin';

export type InfoCardVariant = 'accent' | 'neutral' | 'warning' | 'success';

export type InfoCardSize = 'xs' | 'sm' | 'md';

export type InfoCardProps = {
  variant: InfoCardVariant;
  icon: LucideIcon;
  label: string;
  message: string;
  onDismiss?: () => void;
  expandable?: boolean;
  inlineLabel?: boolean;
  size?: InfoCardSize;
};

export type InfoCardSurfaceProps = InfoCardProps & { expanded: boolean; onPress?: () => void };

const PLATED_LOOKS: Record<InfoCardVariant, { tone: ToneName; sticker: ToneName; tilt: number }> = {
  accent: { tone: 'cyan', sticker: 'pink', tilt: -4 },
  success: { tone: 'primary', sticker: 'yellow', tilt: 3 },
  warning: { tone: 'orange', sticker: 'paper', tilt: -3 },
  neutral: { tone: 'dark', sticker: 'lilac', tilt: 3 },
};

const PLATED_ICONS: Record<InfoCardSize, { sticker: number; icon: number }> = {
  xs: { sticker: 24, icon: 12 },
  sm: { sticker: 30, icon: 16 },
  md: { sticker: 36, icon: 18 },
};

const SLAB_CUT_SCALE = 0.75;

export function infoCardSize(theme: Theme, size: InfoCardSize) {
  const styles = {
    xs: { iconSize: 10, fontSize: theme.typography.fontSize.xxs, circle: theme.size['5'] },
    sm: { iconSize: 12, fontSize: theme.typography.fontSize.xs, circle: theme.size['6'] },
    md: { iconSize: 16, fontSize: theme.typography.fontSize.sm, circle: theme.size['8'] },
  };

  return styles[size];
}

export type InfoCardBodyProps = Pick<
  InfoCardSurfaceProps,
  'label' | 'message' | 'onDismiss' | 'expandable' | 'inlineLabel' | 'expanded'
> & {
  badge: ReactNode;
  fontSize: number;
  dismissSize: number;
  dismissColor: string;
  labelStyle: TextStyle;
  messageColor: string;
};

export function InfoCardBody({
  label,
  message,
  onDismiss,
  expandable,
  inlineLabel,
  expanded,
  badge,
  fontSize,
  dismissSize,
  dismissColor,
  labelStyle,
  messageColor,
}: InfoCardBodyProps) {
  const { dismiss } = useLabels();
  const truncated = expandable && !expanded;

  return (
    <View className="flex-row items-start gap-3">
      {badge}
      <View className="flex-1">
        {inlineLabel ? (
          <Text
            className="font-medium"
            style={{ color: messageColor, fontSize }}
            numberOfLines={truncated ? 2 : undefined}
            ellipsizeMode="tail"
          >
            <Text className="font-bold" style={[labelStyle, { fontSize }]}>
              {label}{' '}
            </Text>
            {message}
          </Text>
        ) : (
          <>
            <View className="flex-row items-center justify-between gap-2">
              <Text className="min-w-0 flex-1 font-bold" style={[labelStyle, { fontSize }]}>
                {label}
              </Text>
              {onDismiss ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={dismiss}
                  onPress={onDismiss}
                  hitSlop={8}
                >
                  <X size={dismissSize} color={dismissColor} />
                </Pressable>
              ) : null}
            </View>
            <Text
              className="mt-0.5 font-medium"
              style={{ color: messageColor, fontSize }}
              numberOfLines={truncated ? 1 : undefined}
              ellipsizeMode="tail"
            >
              {message}
            </Text>
          </>
        )}
      </View>
    </View>
  );
}

function PlatedInfoCard(props: InfoCardSurfaceProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const display = useDisplayFont();
  const cramped = useIsCramped();
  const press = usePressTravel();
  const { variant, icon: Icon, label, size = 'md', expandable = true, onPress } = props;
  const look = PLATED_LOOKS[variant];
  const badgeSize = PLATED_ICONS[size];
  const { fontSize } = infoCardSize(theme, size);
  const ink = skin.tones[look.tone].ink;
  const badge = cramped ? null : (
    <Sticker size={badgeSize.sticker} tone={look.sticker} tilt={look.tilt}>
      {(stickerInk) => <Icon size={badgeSize.icon} color={stickerInk} strokeWidth={2.5} />}
    </Sticker>
  );

  return (
    <Pressable
      onPress={onPress}
      onPressIn={onPress ? press.onPressIn : undefined}
      onPressOut={onPress ? press.onPressOut : undefined}
    >
      <SkinSurface
        tone={look.tone}
        plate="md"
        outline="strong"
        tier="slab"
        cutScale={SLAB_CUT_SCALE}
        radius={theme.borderRadius.control}
        seed={label}
        press={onPress ? press.progress : undefined}
        faceStyle={{ padding: theme.spacing.padding.base }}
      >
        <InfoCardBody
          {...props}
          expandable={expandable}
          fontSize={fontSize}
          dismissSize={badgeSize.icon}
          dismissColor={ink}
          labelStyle={{ ...display, color: ink }}
          messageColor={ink}
          badge={badge}
        />
      </SkinSurface>
    </Pressable>
  );
}

const InfoCardSurface = overridable('InfoCard.Surface', PlatedInfoCard);

export function InfoCard(props: InfoCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <InfoCardSurface
      {...props}
      expanded={isExpanded}
      onPress={props.expandable === false ? undefined : () => setIsExpanded(!isExpanded)}
    />
  );
}
