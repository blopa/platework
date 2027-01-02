import type { ReactNode } from 'react';
import { type GestureResponderEvent, Pressable, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import type { DecorPlacement } from '../skin/decorTypes';
import { SkinSurface } from '../skin/SkinSurface';

const DIALOG_CUT = 0.75;

export type DialogSurfaceProps = {
  maxWidth: number;
  maxHeight?: number;
  /** Look of the box when a host app draws it without a plate. */
  flatClassName?: string;
  flatStyle?: ViewStyle;
  /** Keeps a press on the dialog from reaching a backdrop it is nested in. */
  swallowsPress?: boolean;
  decor?: DecorPlacement[];
  testID?: string;
  children: ReactNode;
};

export function stopPress(event: GestureResponderEvent) {
  event.stopPropagation();
}

function PlatedDialogSurface({
  maxWidth,
  maxHeight,
  swallowsPress = false,
  decor,
  testID,
  children,
}: DialogSurfaceProps) {
  const { cut, plateOffset } = usePlatedSkin();
  const surface = (
    <SkinSurface
      tone="dark"
      tier="slab"
      plate="lg"
      outline="strong"
      cutScale={DIALOG_CUT}
      decor={decor}
      style={{ maxHeight }}
      faceStyle={{
        padding: (cut.chamfer + cut.jitter) * DIALOG_CUT,
        maxHeight: maxHeight === undefined ? undefined : maxHeight - plateOffset.lg,
      }}
      testID={testID}
    >
      {children}
    </SkinSurface>
  );

  return swallowsPress ? (
    <Pressable
      accessible={false}
      focusable={false}
      className="w-full"
      style={{ maxWidth, maxHeight }}
      onPress={stopPress}
    >
      {surface}
    </Pressable>
  ) : (
    <View className="w-full" style={{ maxWidth, maxHeight }}>
      {surface}
    </View>
  );
}

export const DialogSurface = overridable('DialogSurface', PlatedDialogSurface);
