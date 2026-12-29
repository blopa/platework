import { View } from 'react-native';

import { useTheme } from '../hooks/useTheme';

export type StepProgressBarProps = {
  current: number;
  total: number;
  accessibilityLabel?: string;
};

export function StepProgressBar({ current, total, accessibilityLabel }: StepProgressBarProps) {
  const theme = useTheme();

  return (
    <View className="flex-row gap-1.5 px-6 pt-4" accessibilityLabel={accessibilityLabel}>
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            height: 4,
            borderRadius: 2,
            backgroundColor: i < current ? theme.colors.accent.primary : theme.colors.border.light,
          }}
        />
      ))}
    </View>
  );
}
