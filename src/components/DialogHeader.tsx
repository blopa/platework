import { X } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { useLabels } from '../config/hooks';
import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { PlatedKey } from '../skin/PlatedKey';

export type DialogHeaderProps = {
  title: string;
  subtitle?: string;
  onClose: () => void;
  disabled?: boolean;
};

export type DialogHeaderFrameProps = {
  children: ReactNode;
};

export type DialogHeaderCloseKeyProps = {
  onPress: () => void;
  disabled: boolean;
};

function PlatedDialogHeaderFrame({ children }: DialogHeaderFrameProps) {
  const skin = usePlatedSkin();

  return (
    <View
      style={{
        borderBottomWidth: skin.outline.regular,
        borderBottomColor: skin.tones.dark.outline,
      }}
    >
      {children}
    </View>
  );
}

function PlatedDialogHeaderCloseKey({ onPress, disabled }: DialogHeaderCloseKeyProps) {
  const theme = useTheme();
  const labels = useLabels();
  const skin = usePlatedSkin();

  return (
    <PlatedKey
      face={44 - skin.plateOffset.sm}
      tone="yellow"
      radius={theme.borderRadius.tag}
      accessibilityLabel={labels.close}
      onPress={onPress}
      busy={disabled}
      style={disabled ? { opacity: theme.colors.opacity.medium } : undefined}
    >
      {(ink) => <X size={theme.iconSize.sm} color={ink} />}
    </PlatedKey>
  );
}

const Frame = overridable('DialogHeader.Frame', PlatedDialogHeaderFrame);
const CloseKey = overridable('DialogHeader.CloseKey', PlatedDialogHeaderCloseKey);

export function DialogHeader({ title, subtitle, onClose, disabled = false }: DialogHeaderProps) {
  const displayFont = useDisplayFont();

  return (
    <Frame>
      <View className="flex-row items-center justify-between py-3 pl-5 pr-2">
        <View className="flex-1">
          <Text className="text-lg font-semibold text-text-primary" style={displayFont}>
            {title}
          </Text>
          {subtitle ? <Text className="mt-0.5 text-sm text-text-secondary">{subtitle}</Text> : null}
        </View>
        <CloseKey onPress={onClose} disabled={disabled} />
      </View>
    </Frame>
  );
}
