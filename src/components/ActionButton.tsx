import type { LucideIcon } from 'lucide-react-native';
import { Pressable, Text } from 'react-native';

import { overridable } from '../config/overridable';
import { useMeasuredWidth } from '../hooks/useMeasuredWidth';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';
import { Sticker } from '../skin/Sticker';
import { usePressTravel } from '../skin/usePressTravel';
import type { ToneName } from '../theme/skin';
import { insetWidth, layoutActionLabel } from '../utils/fitText';

export type ActionButtonTone = 'accent' | 'muted';

export type ActionButtonProps = {
  tone: ActionButtonTone;
  label: string;
  icon: LucideIcon;
  onPress?: () => void;
  skinTone?: ToneName;
};

export const ACTION_BUTTON_LABEL_LAYOUT = {
  gap: 12,
  comfortableSize: 13,
  maxSize: 16,
  minSize: 10,
} as const;

export function actionButtonPressProps({
  label,
  onPress,
}: Pick<ActionButtonProps, 'label' | 'onPress'>) {
  return {
    accessibilityRole: 'button' as const,
    accessibilityLabel: label.replace(/\n/g, ' '),
    onPress,
  };
}

function PlatedActionButton({
  label,
  icon: Icon,
  onPress,
  skinTone = 'primary',
}: ActionButtonProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const press = usePressTravel();
  const { width, fontScale, onLayout } = useMeasuredWidth();
  const tilePadding = theme.spacing.padding.md;
  const stickerSize = theme.size['8'];
  const faceWidth = width === null ? null : width - skin.plateOffset.sm;
  const contentWidth = insetWidth(faceWidth, tilePadding + skin.outline.regular);
  const { showIcon, fontSize } = layoutActionLabel(label, contentWidth, {
    ...ACTION_BUTTON_LABEL_LAYOUT,
    iconWidth: stickerSize + skin.plateOffset.sm,
    fontScale,
  });

  return (
    <Pressable
      {...actionButtonPressProps({ label, onPress })}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
      onLayout={onLayout}
      style={{ width: '100%' }}
    >
      <SkinSurface
        tone={skinTone}
        plate="sm"
        outline="regular"
        tier="rect"
        press={press.progress}
        radius={theme.borderRadius.control}
        faceStyle={{
          minHeight: theme.size['16'],
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: tilePadding,
          paddingVertical: 12,
          gap: ACTION_BUTTON_LABEL_LAYOUT.gap,
        }}
      >
        {showIcon ? (
          <Sticker tone={skinTone} size={stickerSize}>
            {(ink) => (
              <Icon size={theme.iconSize.lg} color={ink} strokeWidth={theme.strokeWidth.medium} />
            )}
          </Sticker>
        ) : null}
        <Text
          className={`min-w-0 flex-1 font-semibold leading-tight ${showIcon ? '' : 'text-center'}`}
          style={{ fontSize, color: skin.tones[skinTone].ink }}
        >
          {label}
        </Text>
      </SkinSurface>
    </Pressable>
  );
}

export const ActionButton = overridable('ActionButton', PlatedActionButton);
