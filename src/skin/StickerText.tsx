import { type StyleProp, Text, type TextStyle, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import type { ToneName } from '../theme/skin';

export type StickerTextProps = {
  children: string;
  size: number;
  tone?: ToneName;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

const OUTLINE_STEPS = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
] as const;

const HIDDEN_COPY = {
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
  'aria-hidden': true,
  pointerEvents: 'none',
  selectable: false,
} as const;

export function stickerTextBase(display: TextStyle, size: number): TextStyle {
  return {
    ...display,
    fontSize: size,
    lineHeight: Math.round(size * 1.15),
    includeFontPadding: false,
  };
}

function PlatedStickerText({
  children,
  size,
  tone = 'primary',
  className,
  style,
}: StickerTextProps) {
  const display = useDisplayFont();
  const skin = usePlatedSkin();
  const base = stickerTextBase(display, size);
  const palette = skin.tones[tone];
  const stroke = Math.max(2, Math.round(size / 14));
  const depth = Math.max(2, Math.round(size / 10));
  const copy = (dx: number, dy: number, color: string) => (
    <Text
      key={`${color}-${dx}-${dy}`}
      numberOfLines={1}
      {...HIDDEN_COPY}
      style={[base, { color, left: stroke + dx, position: 'absolute', top: stroke + dy }]}
    >
      {children}
    </Text>
  );

  return (
    <View
      className={className}
      style={[
        { padding: stroke, paddingBottom: stroke + depth, paddingRight: stroke + depth },
        style,
      ]}
    >
      {Array.from({ length: depth }, (_, step) => copy(step + 1, step + 1, palette.plate))}
      {OUTLINE_STEPS.map(([dx, dy]) => copy(dx * stroke, dy * stroke, palette.outline))}
      <Text numberOfLines={1} style={[base, { color: palette.fill }]}>
        {children}
      </Text>
    </View>
  );
}

export const StickerText = overridable('StickerText', PlatedStickerText);
