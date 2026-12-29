import { Switch as NativeSwitch } from 'react-native';

import type { SwitchProps } from '../components/Switch';
import { useTheme } from '../hooks/useTheme';

export function FlatSwitch({
  value,
  onValueChange,
  accessibilityLabel,
  disabled,
  testID,
  className,
  style,
}: SwitchProps) {
  const theme = useTheme();

  return (
    <NativeSwitch
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      value={value}
      onValueChange={onValueChange}
      testID={testID}
      className={className}
      style={style}
      trackColor={{
        false: theme.colors.background.hairline,
        true: theme.colors.accent.primary,
      }}
      thumbColor={theme.colors.background.alwaysWhite}
    />
  );
}
