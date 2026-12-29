import { View } from 'react-native';

import { wheelPickerBandFrame, type WheelPickerBandProps } from '../components/wheelPickerParts';
import { useTheme } from '../hooks/useTheme';

export function FlatWheelPickerBand({ inset }: WheelPickerBandProps) {
  const theme = useTheme();

  return (
    <View
      pointerEvents="none"
      style={{
        backgroundColor: theme.colors.background.ink12,
        borderRadius: 12,
        ...wheelPickerBandFrame(inset),
      }}
    />
  );
}
