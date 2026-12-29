import { View } from 'react-native';

import type { SkinSurfaceProps } from '../skin/SkinSurface';

export function FlatSkinSurface({
  className,
  faceClassName,
  style,
  faceStyle,
  testID,
  children,
}: SkinSurfaceProps) {
  return (
    <View className={className} style={style} testID={testID}>
      <View className={faceClassName} style={faceStyle}>
        {children}
      </View>
    </View>
  );
}
