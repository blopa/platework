import { View } from 'react-native';

import { useTheme } from '../hooks/useTheme';

export function FlatSheetGrip() {
  const theme = useTheme();

  return (
    <View
      testID="bottom-sheet-grip"
      pointerEvents="none"
      style={{
        width: theme.size['10'],
        height: 4,
        backgroundColor: theme.colors.text.tertiary,
        borderWidth: 0,
        borderRadius: theme.borderRadius.full,
      }}
    />
  );
}
