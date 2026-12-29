import type { ReactNode } from 'react';
import { type AccessibilityRole, Pressable, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useTheme } from '../hooks/useTheme';
import { PlatedOptionIndicator } from '../skin/PlatedOptionRow';
import { SkinSurface } from '../skin/SkinSurface';

export type SelectableCardSurfaceProps = {
  selected: boolean;
  children: ReactNode;
};

export type SelectableCardCheckProps = {
  selected: boolean;
};

export type SelectableCardProps = {
  isSelected: boolean;
  onToggle: () => void;
  testID?: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityLabel: string;
  children: ReactNode;
  expanded: ReactNode;
};

function PlatedSelectableCardSurface({ selected, children }: SelectableCardSurfaceProps) {
  const theme = useTheme();

  return (
    <SkinSurface
      tone="dark"
      plate="sm"
      plateTone={selected ? 'primary' : 'lilac'}
      outline="regular"
      tier="rect"
      radius={theme.borderRadius.card}
      faceStyle={{ padding: theme.spacing.padding.md }}
    >
      {children}
    </SkinSurface>
  );
}

function PlatedSelectableCardCheck({ selected }: SelectableCardCheckProps) {
  return <PlatedOptionIndicator selected={selected} round={false} />;
}

const SelectableCardSurface = overridable('SelectableCard.Surface', PlatedSelectableCardSurface);
const SelectableCardCheck = overridable('SelectableCard.Check', PlatedSelectableCardCheck);

export function SelectableCard({
  isSelected,
  onToggle,
  testID,
  accessibilityRole,
  accessibilityLabel,
  children,
  expanded,
}: SelectableCardProps) {
  const theme = useTheme();

  return (
    <SelectableCardSurface selected={isSelected}>
      <Pressable
        accessibilityLabel={accessibilityLabel}
        accessibilityRole={accessibilityRole}
        accessibilityState={accessibilityRole === 'checkbox' ? { checked: isSelected } : undefined}
        onPress={onToggle}
        style={{ flexDirection: 'row', gap: theme.spacing.gap.md }}
        testID={testID}
      >
        <View style={{ paddingTop: theme.spacing.padding.xs }}>
          <SelectableCardCheck selected={isSelected} />
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>{children}</View>
      </Pressable>
      {isSelected ? (
        <View
          style={{
            marginTop: theme.spacing.padding.md,
            paddingTop: theme.spacing.padding.md,
            borderTopWidth: theme.borderWidth.thin,
            borderStyle: 'dashed',
            borderColor: theme.colors.border.light,
          }}
        >
          {expanded}
        </View>
      ) : null}
    </SelectableCardSurface>
  );
}
