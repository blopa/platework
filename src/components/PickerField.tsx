import { Pencil, X } from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useTheme } from '../hooks/useTheme';
import { SkinBox } from '../skin/SkinBox';
import { Sticker } from '../skin/Sticker';
import type { ToneName } from '../theme/skin';

export type PickerFieldProps = {
  onPress: () => void;
  disabled: boolean;
  embedded: boolean;
  isCompact: boolean;
  clear?: { label: string; accessibilityLabel: string; onPress: () => void };
  children: ReactNode;
};

export type PickerFieldEditBadgeProps = {
  compact: boolean;
};

export type PickerFieldIconProps = {
  icon: LucideIcon;
  compact: boolean;
  tone: ToneName;
  tilt: number;
};

const PADDING = {
  embedded: { all: '', start: '', end: '' },
  compact: { all: 'p-3', start: 'py-3 pl-3', end: 'py-3 pr-3' },
  regular: { all: 'p-4', start: 'py-4 pl-4', end: 'py-4 pr-4' },
};

function paddingFor(embedded: boolean, isCompact: boolean) {
  if (embedded) {
    return PADDING.embedded;
  }

  return isCompact ? PADDING.compact : PADDING.regular;
}

function PlatedPickerFieldEditBadge() {
  const theme = useTheme();

  return (
    <Sticker tone="yellow" size={24} tilt={3}>
      {(ink) => <Pencil size={theme.iconSize.xs} color={ink} />}
    </Sticker>
  );
}

const PickerFieldEditBadge = overridable<PickerFieldEditBadgeProps>(
  'PickerField.EditBadge',
  PlatedPickerFieldEditBadge
);

function PlatedPickerFieldIcon({ icon: Icon, compact, tone, tilt }: PickerFieldIconProps) {
  const theme = useTheme();

  return (
    <Sticker tone={tone} size={compact ? 28 : 36} tilt={tilt}>
      {(ink) => <Icon size={compact ? theme.iconSize.sm : theme.iconSize.md} color={ink} />}
    </Sticker>
  );
}

export const PickerFieldIcon = overridable('PickerField.Icon', PlatedPickerFieldIcon);

export function PickerField({
  onPress,
  disabled,
  embedded,
  isCompact,
  clear,
  children,
}: PickerFieldProps) {
  const theme = useTheme();
  const Surface = embedded ? View : SkinBox;
  const padding = paddingFor(embedded, isCompact);
  const surfaceClasses = embedded
    ? 'min-w-0 overflow-hidden rounded-control bg-transparent'
    : 'rounded-control border border-ink/10 bg-bg-card';
  const editIcon = clear ? null : (
    <View className="shrink-0 justify-center pl-2">
      <PickerFieldEditBadge compact={isCompact} />
    </View>
  );

  return (
    <Surface className={`${surfaceClasses} flex-row items-center`}>
      <Pressable
        accessibilityRole="button"
        className={`min-w-0 flex-1 flex-row items-center ${clear ? padding.start : padding.all}`}
        onPress={onPress}
        disabled={disabled}
      >
        {children}
        {editIcon}
      </Pressable>
      {clear ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={clear.accessibilityLabel}
          className={`shrink-0 flex-row items-center gap-1 self-stretch pl-2 ${padding.end}`}
          onPress={clear.onPress}
          disabled={disabled}
          hitSlop={8}
        >
          <X size={theme.iconSize.xs} color={theme.colors.accent.primary} />
          <Text className="text-sm font-medium text-accent-primary">{clear.label}</Text>
        </Pressable>
      ) : null}
    </Surface>
  );
}
