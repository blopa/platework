import type { ReactNode } from 'react';
import {
  Image,
  type ImageSourcePropType,
  type StyleProp,
  View,
  type ViewStyle,
} from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import type { ToneName } from '../theme/skin';
import { SkinSurface } from './SkinSurface';

export type StickerProps = {
  children: (ink: string) => ReactNode;
  size?: number;
  tilt?: number;
  tone?: ToneName;
  /** How to draw it unplated, for a host's `Sticker` override. */
  flatStyle?: StyleProp<ViewStyle>;
  flatClassName?: string;
  flatInk?: string;
};

const DEFAULT_SIZE = 40;

function PlatedSticker({
  children,
  size = DEFAULT_SIZE,
  tilt = 0,
  tone = 'primary',
}: StickerProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const centered = {
    alignItems: 'center',
    height: size,
    justifyContent: 'center',
    width: size,
  } as const;

  const footprint = size + skin.plateOffset.sm;

  return (
    <SkinSurface
      tone={tone}
      plate="sm"
      radius={theme.borderRadius.inner}
      faceStyle={centered}
      style={[
        { height: footprint, width: footprint },
        tilt ? { transform: [{ rotate: `${tilt}deg` }] } : undefined,
      ]}
    >
      {children(skin.tones[tone].ink)}
    </SkinSurface>
  );
}

export const Sticker = overridable('Sticker', PlatedSticker);

export function StickerPhoto({ source }: { source: ImageSourcePropType }) {
  return (
    <View className="h-full w-full overflow-hidden rounded-inner">
      <Image source={source} className="h-full w-full" resizeMode="cover" />
    </View>
  );
}
