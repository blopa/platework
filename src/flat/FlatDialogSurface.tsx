import { Pressable, View } from 'react-native';

import { type DialogSurfaceProps, stopPress } from '../components/DialogSurface';

export function FlatDialogSurface({
  maxWidth,
  maxHeight,
  flatClassName = '',
  flatStyle,
  swallowsPress = false,
  children,
}: DialogSurfaceProps) {
  const className = `w-full overflow-hidden border border-border-dark ${flatClassName}`;
  const style = [{ maxWidth, maxHeight }, flatStyle];

  return swallowsPress ? (
    <Pressable
      accessible={false}
      focusable={false}
      className={className}
      style={style}
      onPress={stopPress}
    >
      {children}
    </Pressable>
  ) : (
    <View className={className} style={style}>
      {children}
    </View>
  );
}
