import { View } from 'react-native';

import type { ModalHeaderFrameProps } from '../components/ModalHeader';

export function FlatModalHeaderFrame({ children }: ModalHeaderFrameProps) {
  return <View className="border-b border-border-light bg-bg-primary">{children}</View>;
}

export function FlatModalHeaderAccent() {
  return null;
}
