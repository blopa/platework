import { X } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { useLabels } from '../config/hooks';
import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { useIsCramped } from '../hooks/useIsCramped';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinPressable } from '../skin/SkinBox';

export type SheetHeaderProps = {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  onClose?: () => void;
  belowGrip?: boolean;
};

function PlatedSheetGrip() {
  const theme = useTheme();
  const skin = usePlatedSkin();

  return (
    <View
      testID="bottom-sheet-grip"
      pointerEvents="none"
      style={{
        width: theme.size['10'],
        height: skin.outline.strong * 2,
        backgroundColor: skin.tones.primary.fill,
        borderColor: skin.tones.primary.ink,
        borderWidth: skin.outline.regular,
        borderRadius: theme.borderRadius.full,
      }}
    />
  );
}

export const SheetGrip = overridable('SheetGrip', PlatedSheetGrip);

export function SheetHeader({ title, subtitle, icon, onClose, belowGrip }: SheetHeaderProps) {
  const theme = useTheme();
  const labels = useLabels();
  const displayFont = useDisplayFont();
  const isCramped = useIsCramped();

  return (
    <View
      className={`flex-row items-center justify-between gap-3 px-6 pb-4 ${belowGrip ? 'pt-1' : 'pt-4'}`}
    >
      <View className="min-w-0 flex-1 flex-row items-center gap-3">
        {icon && !isCramped ? <View className="shrink-0">{icon}</View> : null}
        <View className="min-w-0 flex-1">
          <Text className="text-lg font-semibold text-text-primary" style={displayFont}>
            {title}
          </Text>
          {subtitle ? <Text className="mt-0.5 text-sm text-text-secondary">{subtitle}</Text> : null}
        </View>
      </View>
      {onClose ? (
        <SkinPressable
          accessibilityRole="button"
          accessibilityLabel={labels.close}
          hitSlop={4}
          className="h-9 w-9 shrink-0 items-center justify-center rounded-control bg-bg-tint active:opacity-70"
          onPress={() => onClose()}
        >
          <X size={theme.iconSize.md} color={theme.colors.text.secondary} />
        </SkinPressable>
      ) : null}
    </View>
  );
}
