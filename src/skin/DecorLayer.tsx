import { View, type StyleProp, type ViewStyle } from 'react-native';

import { Halftone } from './decor/Halftone';
import { Sparks } from './decor/Sparks';
import { Squiggle } from './decor/Squiggle';
import { Stairs } from './decor/Stairs';
import { Triangle } from './decor/Triangle';
import type { DecorPlacement } from './decorTypes';
import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import type { SkinTone } from '../theme/skin';

const DEFAULT_SIZE = { squiggle: 56, triangle: 28, sparks: 26, stairs: 40, halftone: 0 } as const;
const STAIR_STEPS = 4;

function anchorStyle(placement: DecorPlacement): ViewStyle {
  const x = placement.x ?? 0;
  const y = placement.y ?? 0;
  const horizontal = placement.anchor.endsWith('Left') ? { left: x } : { right: x };
  const vertical = placement.anchor.startsWith('top') ? { top: y } : { bottom: y };

  return {
    position: 'absolute',
    ...horizontal,
    ...vertical,
    ...(placement.rotate && placement.shape !== 'triangle'
      ? { transform: [{ rotate: `${placement.rotate}deg` }] }
      : null),
  };
}

function ShapeFor({ placement, tone }: { placement: DecorPlacement; tone: SkinTone }) {
  const size = placement.size ?? DEFAULT_SIZE[placement.shape];
  const colors = { color: tone.fill, outline: tone.outline };

  switch (placement.shape) {
    case 'squiggle':
      return <Squiggle {...colors} width={size} />;
    case 'triangle':
      return <Triangle {...colors} size={size} rotate={placement.rotate} />;
    case 'halftone':
      return <Halftone color={tone.fill} />;
    case 'sparks':
      return <Sparks {...colors} size={size} />;
    case 'stairs':
      return <Stairs {...colors} step={Math.round(size / STAIR_STEPS)} steps={STAIR_STEPS} />;
  }
}

export type DecorLayerProps = {
  placements: DecorPlacement[];
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedDecorLayer({ placements, className, style }: DecorLayerProps) {
  const skin = usePlatedSkin();
  const shown = Math.round(placements.length * Math.min(skin.decorDensity, 1));
  if (shown === 0) {
    return null;
  }

  return (
    <View
      className={className}
      pointerEvents="none"
      style={[{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }, style]}
    >
      {placements.slice(0, shown).map((placement) => (
        <View
          key={`${placement.shape}-${placement.anchor}-${placement.x ?? 0}-${placement.y ?? 0}`}
          pointerEvents="none"
          style={anchorStyle(placement)}
        >
          <ShapeFor placement={placement} tone={skin.tones[placement.tone]} />
        </View>
      ))}
    </View>
  );
}

export const DecorLayer = overridable('DecorLayer', PlatedDecorLayer);
