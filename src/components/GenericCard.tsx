import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import type { DecorPlacement } from '../skin/decorTypes';
import type { ToneName } from '../theme/skin';
import type { CardVariant } from './cardSurface';
import { SkinCard } from './SkinCard';

export type { CardVariant };

export type GenericCardProps = {
  children: ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  selected?: boolean;
  variant?: CardVariant;
  isPressable?: boolean;
  accessibilityRole?: 'button';
  accessibilityLabel?: string;
  fill?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  decor?: DecorPlacement[];
  tone?: ToneName;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedGenericCard(props: GenericCardProps) {
  return <SkinCard {...props} />;
}

export const GenericCard = overridable('GenericCard', PlatedGenericCard);
