import { View } from 'react-native';

import type { ModalFooterProps } from '../components/ModalFooter';
import { useTheme } from '../hooks/useTheme';

export function FlatModalFooter({ children }: ModalFooterProps) {
  const theme = useTheme();

  return (
    <>
      {children}
      <View style={{ height: theme.spacing.margin.base }} />
    </>
  );
}
