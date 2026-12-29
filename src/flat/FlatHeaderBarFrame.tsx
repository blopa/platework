import { View } from 'react-native';

import type { HeaderBarFrameProps } from '../components/HeaderBar';

export function FlatHeaderBarFrame({ pushed, testID, children }: HeaderBarFrameProps) {
  return (
    <View
      className={`min-h-14 flex-row items-center gap-2 border-b border-border-light bg-bg-primary py-2 ${pushed ? 'pl-2 pr-4' : 'px-4'}`}
      testID={testID}
    >
      {children}
    </View>
  );
}
