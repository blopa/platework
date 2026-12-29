import { X } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import type { DialogHeaderCloseKeyProps, DialogHeaderFrameProps } from '../components/DialogHeader';
import { useLabels } from '../config/hooks';
import { useTheme } from '../hooks/useTheme';

export function FlatDialogHeaderFrame({ children }: DialogHeaderFrameProps) {
  const theme = useTheme();

  return (
    <View
      style={{
        borderBottomWidth: theme.borderWidth.thin,
        borderBottomColor: theme.colors.border.dark,
      }}
    >
      {children}
    </View>
  );
}

export function FlatDialogHeaderCloseKey({ onPress, disabled }: DialogHeaderCloseKeyProps) {
  const theme = useTheme();
  const labels = useLabels();

  return (
    <Pressable
      accessibilityLabel={labels.close}
      accessibilityRole="button"
      className="h-11 w-11 items-center justify-center"
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
    >
      <X size={theme.iconSize.sm} color={theme.colors.text.secondary} />
    </Pressable>
  );
}
