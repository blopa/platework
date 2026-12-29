import { Text, View } from 'react-native';

import type { SkinTagProps } from '../components/SkinTag';

export function FlatSkinTag({
  label,
  className = 'rounded-tag px-2 py-1',
  textClassName = 'text-xs font-semibold',
  style,
  textStyle,
  flatClassName,
  flatStyle,
  flatTextStyle,
}: SkinTagProps) {
  return (
    <View className={flatClassName ?? className} style={[style, flatStyle]}>
      <Text className={textClassName} style={[textStyle, flatTextStyle]}>
        {label}
      </Text>
    </View>
  );
}
