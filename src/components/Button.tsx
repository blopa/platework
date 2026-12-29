import type { StyleProp, ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import type { ToneName } from '../theme/skin';
import type { ButtonIcon } from './buttonIcon';
import type { ButtonSize, ButtonVariant } from './buttonMetrics';
import { SkinButton } from './SkinButton';

export type ButtonWidth = 'full' | 'flex-1' | 'flex-2' | 'auto';

export type ButtonProps = {
  label: string;
  labelAccessory?: string;
  onPress?: () => void;
  iconBgColor?: string;
  iconColor?: string;
  icon?: ButtonIcon;
  iconPosition?: 'left' | 'right';
  size?: ButtonSize;
  width?: ButtonWidth;
  variant?: ButtonVariant;
  platedTone?: Exclude<ToneName, 'dark'>;
  stickerTone?: Exclude<ToneName, 'dark'>;
  disabled?: boolean;
  loading?: boolean;
  presentationOnly?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
};

function PlatedButton(props: ButtonProps) {
  return <SkinButton {...props} />;
}

export const Button = overridable('Button', PlatedButton);
