import { type ReactNode, useRef, useState } from 'react';
import type { TextInputInstance } from 'react-native';
import { Platform, Text, TextInput as RNTextInput, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useTheme } from '../hooks/useTheme';
import { FieldSurface } from '../skin/FieldSurface';
import type { Theme } from '../theme/createTheme';

export type BigNumberInputVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'accent';

export type BigNumberInputSize = 'full' | 'half';

export type BigNumberInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  topRightElement: ReactNode;
  variant?: BigNumberInputVariant;
  size?: BigNumberInputSize;
  allowDecimals?: boolean;
};

export type BigNumberInputBoxProps = {
  focused: boolean;
  variant: BigNumberInputVariant;
  size: BigNumberInputSize;
  padding: number;
  children: ReactNode;
};

export function bigNumberInputWidth(size: BigNumberInputSize) {
  return size === 'half' ? '47%' : '100%';
}

const getVariantsData = (theme: Theme) => {
  const sizeConfig = {
    full: {
      padding: theme.spacing.padding['5'],
      fontSize: theme.typography.fontSize['5xl'],
    },
    half: {
      padding: theme.spacing.padding.base,
      fontSize: theme.typography.fontSize['4xl'],
    },
  };

  const variantColors: Record<BigNumberInputVariant, string> = {
    default: theme.colors.accent.primary,
    success: theme.colors.status.success,
    warning: theme.colors.status.warning,
    error: theme.colors.status.error,
    info: theme.colors.status.info,
    accent: theme.colors.accent.primary,
  };

  return {
    sizeConfig,
    variantColors,
  };
};

function PlatedBigNumberInputBox({ focused, size, padding, children }: BigNumberInputBoxProps) {
  return (
    <FieldSurface
      focused={focused}
      style={{ width: bigNumberInputWidth(size) }}
      faceStyle={{ padding }}
    >
      {children}
    </FieldSurface>
  );
}

const BigNumberInputBox = overridable('BigNumberInput.Box', PlatedBigNumberInputBox);

export function BigNumberInput({
  label,
  value,
  onChange,
  topRightElement,
  variant = 'default',
  size = 'full',
  allowDecimals = false,
}: BigNumberInputProps) {
  const theme = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInputInstance>(null);
  const { sizeConfig, variantColors } = getVariantsData(theme);

  const highlightColor = variantColors[variant];
  const config = sizeConfig[size];

  return (
    <BigNumberInputBox focused={isFocused} variant={variant} size={size} padding={config.padding}>
      <View className="mb-1 flex-row items-start justify-between gap-2">
        <Text className="min-w-0 flex-1 text-xs font-semibold text-text-secondary">{label}</Text>
        {topRightElement}
      </View>
      <RNTextInput
        ref={inputRef}
        accessibilityLabel={label}
        value={value}
        onChangeText={onChange}
        placeholder="0"
        placeholderTextColor={theme.colors.text.primary12}
        keyboardType={allowDecimals ? 'decimal-pad' : 'numeric'}
        selectTextOnFocus={Platform.OS === 'ios'}
        onFocus={() => {
          setIsFocused(true);
          if (Platform.OS === 'android') {
            inputRef.current?.setSelection(0, value?.length ?? 0);
          }
        }}
        onBlur={() => setIsFocused(false)}
        className="w-full border-0 bg-transparent p-0 font-bold text-text-primary"
        style={{
          fontSize: config.fontSize,
        }}
      />
      {isFocused ? (
        <View
          className="absolute bottom-0 left-0 right-0 h-1 rounded-b-control"
          style={{ backgroundColor: highlightColor }}
        />
      ) : null}
    </BigNumberInputBox>
  );
}
