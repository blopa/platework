import { ChevronDown, ChevronUp } from 'lucide-react-native';
import { type ReactNode, useRef } from 'react';
import type { StyleProp, TextInputInstance, ViewStyle } from 'react-native';
import { Pressable, Text, TextInput } from 'react-native';

import { useLabels } from '../config/hooks';
import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { FieldSurface } from '../skin/FieldSurface';
import { SkinSurface } from '../skin/SkinSurface';

export type NumericInputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  unit: string;
  unitColor?: string;
  onIncrement?: () => void;
  onDecrement?: () => void;
  onBlur?: () => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export type NumericInputStepButtonProps = {
  direction: 'increase' | 'decrease';
  accessibilityLabel: string;
  onPress: () => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export type NumericInputBoxProps = {
  children: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedStepButton({
  direction,
  accessibilityLabel,
  onPress,
  className,
  style,
}: NumericInputStepButtonProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const primaryInk = skin.tones.primary.ink;
  const Chevron = direction === 'increase' ? ChevronUp : ChevronDown;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      className={className ? `w-full active:opacity-80 ${className}` : 'w-full active:opacity-80'}
      style={style}
      onPress={onPress}
    >
      <SkinSurface
        tone="primary"
        plate="none"
        outline="regular"
        tier="rect"
        className="w-full"
        faceClassName="items-center justify-center py-1.5"
      >
        <Chevron size={theme.iconSize.sm} color={primaryInk} />
      </SkinSurface>
    </Pressable>
  );
}

const NumericInputStepButton = overridable('NumericInput.StepButton', PlatedStepButton);

function PlatedBox({ children, className, style }: NumericInputBoxProps) {
  return (
    <FieldSurface
      className={className ? `flex-1 ${className}` : 'flex-1'}
      style={style}
      faceClassName="flex-col items-center gap-1 p-4"
    >
      {children}
    </FieldSurface>
  );
}

const NumericInputBox = overridable('NumericInput.Box', PlatedBox);

export function NumericInput({
  label,
  value,
  onChangeText,
  unit,
  unitColor,
  onIncrement,
  onDecrement,
  onBlur,
  className,
  style,
}: NumericInputProps) {
  const labels = useLabels();
  const theme = useTheme();
  const unitColorFinal = unitColor || theme.colors.accent.primary;
  const inputRef = useRef<TextInputInstance | null>(null);

  return (
    <NumericInputBox className={className} style={style}>
      <Text
        className="font-bold text-text-tertiary"
        style={{ fontSize: theme.typography.fontSize.xs }}
      >
        {label}
      </Text>
      {onIncrement ? (
        <NumericInputStepButton
          direction="increase"
          accessibilityLabel={labels.increase}
          onPress={onIncrement}
        />
      ) : null}
      <TextInput
        ref={inputRef}
        accessibilityLabel={label}
        selectTextOnFocus
        className="w-full border-none bg-transparent p-0 text-center text-3xl font-bold text-text-primary"
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        keyboardType="numeric"
        style={{ borderWidth: theme.borderWidth.none }}
      />
      <Text className="text-xs font-medium" style={{ color: unitColorFinal }}>
        {unit}
      </Text>
      {onDecrement ? (
        <NumericInputStepButton
          direction="decrease"
          accessibilityLabel={labels.decrease}
          onPress={onDecrement}
        />
      ) : null}
    </NumericInputBox>
  );
}
