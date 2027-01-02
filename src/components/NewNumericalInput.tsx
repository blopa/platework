import { Minus, Plus } from 'lucide-react-native';
import { type ReactNode, useRef } from 'react';
import type { StyleProp, TextInputInstance, ViewStyle } from 'react-native';
import { Pressable, Text, TextInput, View } from 'react-native';

import { useHaptics, useLabels } from '../config/hooks';
import { overridable } from '../config/overridable';
import { useKeyedState } from '../hooks/useKeyedState';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { FieldSurface } from '../skin/FieldSurface';
import { SkinSurface } from '../skin/SkinSurface';

export type NewNumericalInputProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  step?: number;
  variant?: 'default' | 'compact';
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export type NewNumericalInputStepButtonProps = {
  direction: 'decrease' | 'increase';
  iconSize: number;
  accessibilityLabel: string;
  accessibilityHint?: string;
  onPress: () => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export type NewNumericalInputBoxProps = {
  compact: boolean;
  children: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedStepButton({
  direction,
  iconSize,
  accessibilityLabel,
  accessibilityHint,
  onPress,
  className,
  style,
}: NewNumericalInputStepButtonProps) {
  const skin = usePlatedSkin();
  const primaryInk = skin.tones.primary.ink;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      className={className ? `flex-shrink-0 ${className}` : 'flex-shrink-0'}
      style={style}
      hitSlop={12}
    >
      <SkinSurface
        tone="primary"
        plate="none"
        outline="regular"
        tier="rect"
        faceClassName="items-center justify-center p-1"
      >
        {direction === 'decrease' ? (
          <Minus size={iconSize} color={primaryInk} strokeWidth={3} />
        ) : (
          <Plus size={iconSize} color={primaryInk} strokeWidth={3} />
        )}
      </SkinSurface>
    </Pressable>
  );
}

const NewNumericalInputStepButton = overridable('NewNumericalInput.StepButton', PlatedStepButton);

function PlatedBox({ compact, children, className, style }: NewNumericalInputBoxProps) {
  return (
    <FieldSurface
      className={className ? `w-full ${className}` : 'w-full'}
      style={style}
      faceClassName={`flex w-full flex-row items-center justify-between ${compact ? 'gap-0.5 px-2.5 py-1.5' : 'gap-2 px-4 py-3'}`}
    >
      {children}
    </FieldSurface>
  );
}

const NewNumericalInputBox = overridable('NewNumericalInput.Box', PlatedBox);

export default function NewNumericalInput({
  label,
  value,
  onChange,
  min = 0,
  step = 1,
  variant = 'default',
  className,
  style,
}: NewNumericalInputProps) {
  const labels = useLabels();
  const haptics = useHaptics();
  const theme = useTheme();
  const [inputValue, setInputValue] = useKeyedState(() => value.toString(), [value]);
  const inputRef = useRef<TextInputInstance | null>(null);
  const isCompact = variant === 'compact';

  const handleInputChange = (val: string) => {
    if (val !== '' && !/^\d+$/.test(val)) {
      return;
    }

    setInputValue(val);
    if (val !== '') {
      const numVal = parseInt(val, 10);
      onChange(Math.max(min, numVal));
    }
  };

  const handleInputBlur = () => {
    let newValue = inputValue === '' ? min : parseInt(inputValue, 10);

    if (newValue < min) {
      newValue = min;
    }

    if (newValue !== value) {
      onChange(newValue);
    }

    setInputValue(newValue.toString());
  };

  const handleDecrement = () => {
    const newValue = Math.max(min, value - step);
    if (newValue !== value) {
      haptics.selection();
    }

    onChange(newValue);
  };

  const handleIncrement = () => {
    haptics.selection();
    onChange(value + step);
  };

  const stepIconSize = isCompact ? 16 : 20;

  return (
    <View className={className ? `w-full ${className}` : 'w-full'} style={style}>
      <Text
        className={`text-xs font-semibold ${isCompact ? 'mb-1.5' : 'mb-3'}`}
        style={{ color: theme.colors.accent.primary }}
      >
        {label}
      </Text>
      <NewNumericalInputBox compact={isCompact}>
        <NewNumericalInputStepButton
          direction="decrease"
          iconSize={stepIconSize}
          accessibilityLabel={labels.decrease}
          accessibilityHint={label}
          onPress={handleDecrement}
        />
        <TextInput
          ref={inputRef}
          accessibilityLabel={label}
          value={inputValue}
          onChangeText={handleInputChange}
          onBlur={handleInputBlur}
          className={`min-w-0 flex-1 bg-transparent text-center font-bold ${isCompact ? 'text-lg' : 'text-2xl'}`}
          style={{ color: theme.colors.text.primary }}
          keyboardType="numeric"
          placeholderTextColor={theme.colors.text.secondary}
          selectTextOnFocus={true}
        />
        <NewNumericalInputStepButton
          direction="increase"
          iconSize={stepIconSize}
          accessibilityLabel={labels.increase}
          accessibilityHint={label}
          onPress={handleIncrement}
        />
      </NewNumericalInputBox>
    </View>
  );
}
