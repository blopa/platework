import type { ReactNode } from 'react';
import { View } from 'react-native';

/** A phone-wide column, the width these components are drawn for. */
export function Frame({ children, width = 360 }: { children: ReactNode; width?: number }) {
  return <View style={{ gap: 16, maxWidth: width, width: '100%' }}>{children}</View>;
}
