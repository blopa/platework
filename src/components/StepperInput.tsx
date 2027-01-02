import { Minus, Plus } from 'lucide-react-native';
import { FC, ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LayoutChangeEvent, StyleProp, TextInputInstance, ViewStyle } from 'react-native';
import { Keyboard, Platform, Pressable, Text, TextInput, View } from 'react-native';

import { useHaptics, useLabels, useNumberFormat } from '../config/hooks';
import { overridable } from '../config/overridable';
import { useKeyedState } from '../hooks/useKeyedState';
import { useMeasuredWidth } from '../hooks/useMeasuredWidth';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { FieldSurface } from '../skin/FieldSurface';
import { PlatedKey } from '../skin/PlatedKey';
import { fitLineFontSize } from '../utils/fitText';
import {
  getDecimalSeparator,
  parseLocalizedDecimalString,
  sanitizeLocalizedIntegerInput,
  sanitizeLocalizedSignedDecimalInput,
} from '../utils/localizedDecimalInput';

const STEPPER_SLOT_INSET = 12;
const AUTO_FOCUS_DELAY_MS = 450;
const STEP_KEY_SIZE = 56;

export type StepperInputStepKind = 'decrease' | 'increase';

export type StepperInputProps = {
  label: string;
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onChangeValue?: (newValue: number) => void;
  onFocus?: () => void;
  unit?: string;
  step?: number;
  variant?: 'default' | 'portion';
  maxFractionDigits?: number;
  autoFocus?: boolean;
  emptyValue?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export type StepperInputStepKeyProps = {
  kind: StepperInputStepKind;
  isPortion: boolean;
  accessibilityHint?: string;
  onPress: () => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedStepKey({
  kind,
  accessibilityHint,
  onPress,
  className,
  style,
}: StepperInputStepKeyProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const labels = useLabels();
  const { Icon, accessibilityLabel } =
    kind === 'decrease'
      ? { Icon: Minus, accessibilityLabel: labels.decreaseValue }
      : { Icon: Plus, accessibilityLabel: labels.increaseValue };

  return (
    <PlatedKey
      className={className ? `flex-shrink-0 ${className}` : 'flex-shrink-0'}
      style={style}
      face={STEP_KEY_SIZE - skin.plateOffset.sm}
      tone="primary"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
    >
      {(toneInk) => <Icon size={theme.iconSize.lg} color={toneInk} />}
    </PlatedKey>
  );
}

const StepperInputStepKey = overridable('StepperInput.StepKey', PlatedStepKey);

export type StepperInputValueSlotProps = {
  editing: boolean;
  isPortion: boolean;
  input: ReactNode;
  text: ReactNode;
  onPressText: () => void;
  onLayout: (event: LayoutChangeEvent) => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedValueSlot({
  editing,
  input,
  text,
  onPressText,
  onLayout,
  className,
  style,
}: StepperInputValueSlotProps) {
  const slot = editing ? (
    <View className="min-w-0 flex-1 flex-row items-center justify-center" onLayout={onLayout}>
      {input}
    </View>
  ) : (
    <Pressable
      accessibilityRole="button"
      className="min-w-0 flex-1 items-center justify-center"
      onPress={onPressText}
      onLayout={onLayout}
    >
      {text}
    </Pressable>
  );

  return (
    <FieldSurface
      focused={editing}
      className={className ? `h-14 min-w-0 flex-1 ${className}` : 'h-14 min-w-0 flex-1'}
      style={style}
      faceClassName="min-w-0 flex-1 flex-row items-center justify-center"
    >
      {slot}
    </FieldSurface>
  );
}

const StepperInputValueSlot = overridable('StepperInput.ValueSlot', PlatedValueSlot);

export const StepperInput: FC<StepperInputProps> = ({
  label,
  value,
  onIncrement,
  onDecrement,
  onChangeValue,
  onFocus,
  unit,
  step = 1,
  variant = 'default',
  maxFractionDigits = 1,
  autoFocus = false,
  emptyValue,
  className,
  style,
}) => {
  const theme = useTheme();
  const { locale, formatDecimal, formatInteger } = useNumberFormat();
  const haptics = useHaptics();
  const decimalSeparator = useMemo(() => getDecimalSeparator(locale), [locale]);
  const formatValue = useCallback(
    (v: number) => {
      if (maxFractionDigits === 0 || v % 1 === 0) {
        return formatInteger(v, { useGrouping: false });
      }

      return formatDecimal(v, maxFractionDigits);
    },
    [formatDecimal, formatInteger, maxFractionDigits]
  );

  const isPortion = variant === 'portion';

  const { width: slotWidth, fontScale, onLayout: onSlotLayout } = useMeasuredWidth();
  const [editing, setEditing] = useState(autoFocus);
  const editText = (v: number) => (v === emptyValue ? '' : formatValue(v));
  const parseText = (text: string) =>
    maxFractionDigits === 0
      ? parseInt(text, 10) || 0
      : parseLocalizedDecimalString(text, decimalSeparator, maxFractionDigits);
  const [inputValue, setInputValue] = useKeyedState<string>(
    (previous) => {
      const typed = previous?.value;
      if (typed === undefined) {
        return editText(value);
      }

      const isEmptyEcho = value === emptyValue && (typed === '' || typed === '-');
      const shownPrecision = 0.5 * 10 ** -maxFractionDigits;
      const isEcho = isEmptyEcho || Math.abs(parseText(typed) - value) < shownPrecision;

      return isEcho ? typed : editText(value);
    },
    [value]
  );
  const inputRef = useRef<TextInputInstance>(null);

  const nominalValueSize = isPortion
    ? theme.typography.fontSize['4xl']
    : theme.typography.fontSize['2xl'];
  const valueFontSize = fitLineFontSize(
    `${editing ? inputValue : formatValue(value)}${unit ? ` ${unit}` : ''}`,
    slotWidth === null ? null : slotWidth - STEPPER_SLOT_INSET,
    { maxSize: nominalValueSize, minSize: theme.typography.fontSize.lg, fontScale }
  );
  const unitFontSize = Math.min(theme.typography.fontSize['2xl'], valueFontSize);

  useEffect(() => {
    if (!autoFocus) {
      return;
    }

    // react-native-web gives focus back to the menu that opened this sheet once that menu has faded out (300 ms)
    const timer = setTimeout(() => inputRef.current?.focus(), AUTO_FOCUS_DELAY_MS);

    return () => clearTimeout(timer);
  }, [autoFocus]);

  useEffect(() => {
    const subscription = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        if (editing) {
          inputRef.current?.blur();
        }
      }
    );

    return () => subscription.remove();
  }, [editing]);

  const stepBy = (delta: number) => {
    if (editing) {
      setInputValue((prev) => formatValue(parseText(prev) + delta));
    }
  };

  const handleValuePress = () => {
    setInputValue(editText(value));
    setEditing(true);
    onFocus?.();
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);
  };

  const handleInputChange = (text: string) => {
    if (maxFractionDigits === 0) {
      const sanitized = sanitizeLocalizedIntegerInput(text);
      setInputValue(sanitized);
      if (sanitized === '') {
        if (emptyValue !== undefined) {
          onChangeValue?.(emptyValue);
        }

        return;
      }

      const num = parseInt(sanitized, 10);
      if (!Number.isNaN(num) && onChangeValue) {
        onChangeValue(num);
      }

      return;
    }

    const sanitized = sanitizeLocalizedSignedDecimalInput(
      text,
      decimalSeparator,
      maxFractionDigits
    );
    setInputValue(sanitized);
    if (sanitized === '' || sanitized === '-') {
      if (emptyValue !== undefined) {
        onChangeValue?.(emptyValue);
      }

      return;
    }

    const num = parseLocalizedDecimalString(sanitized, decimalSeparator, maxFractionDigits);
    if (onChangeValue) {
      onChangeValue(num);
    }
  };

  const handleInputBlur = () => {
    setEditing(false);
    if (maxFractionDigits === 0) {
      const num = parseInt(inputValue, 10);
      if (!Number.isNaN(num) && onChangeValue) {
        onChangeValue(num);
      } else {
        setInputValue(formatValue(value));
      }

      return;
    }

    const num = parseLocalizedDecimalString(inputValue, decimalSeparator, maxFractionDigits);
    if (inputValue.trim() !== '' && inputValue.trim() !== '-' && onChangeValue) {
      onChangeValue(num);
    } else {
      setInputValue(formatValue(value));
    }
  };

  const handleInputSubmit = () => {
    inputRef.current?.blur();
  };

  const editingInput = (
    <>
      <TextInput
        ref={inputRef}
        accessibilityLabel={label}
        value={inputValue}
        onChangeText={handleInputChange}
        onBlur={handleInputBlur}
        onSubmitEditing={handleInputSubmit}
        keyboardType={maxFractionDigits === 0 ? 'numeric' : 'decimal-pad'}
        className="min-w-0 flex-1 p-0 text-center font-bold text-text-primary"
        style={{
          padding: theme.spacing.padding.zero,
          margin: theme.spacing.margin.zero,
          color: theme.colors.text.primary,
          fontSize: valueFontSize,
        }}
        returnKeyType="done"
        selectTextOnFocus={Platform.OS === 'ios'}
        onFocus={() => {
          onFocus?.();
          if (Platform.OS === 'android') {
            inputRef.current?.setSelection(0, inputValue?.length ?? 0);
          }
        }}
      />
      {unit ? (
        <Text
          className="ml-1 mr-2 flex-shrink-0 font-normal text-text-tertiary"
          style={{ fontSize: unitFontSize }}
        >
          {unit}
        </Text>
      ) : null}
    </>
  );

  const displayText = (
    <Text
      className="text-center font-bold text-text-primary"
      style={{ fontSize: valueFontSize }}
      numberOfLines={1}
      ellipsizeMode="tail"
    >
      {formatValue(value)}{' '}
      {unit ? (
        <Text className="font-normal text-text-tertiary" style={{ fontSize: unitFontSize }}>
          {unit}
        </Text>
      ) : null}
    </Text>
  );

  return (
    <View
      className={className ? `flex flex-col gap-2 ${className}` : 'flex flex-col gap-2'}
      style={style}
    >
      <Text className="text-xs font-semibold" style={{ color: theme.colors.accent.primary }}>
        {label}
      </Text>
      <View className="flex flex-row items-center gap-2 overflow-hidden">
        <StepperInputStepKey
          kind="decrease"
          accessibilityHint={label}
          isPortion={isPortion}
          onPress={() => {
            haptics.selection();
            stepBy(-step);
            onDecrement();
          }}
        />
        <StepperInputValueSlot
          editing={editing}
          isPortion={isPortion}
          input={editingInput}
          text={displayText}
          onPressText={handleValuePress}
          onLayout={onSlotLayout}
        />
        <StepperInputStepKey
          kind="increase"
          accessibilityHint={label}
          isPortion={isPortion}
          onPress={() => {
            haptics.selection();
            stepBy(step);
            onIncrement();
          }}
        />
      </View>
    </View>
  );
};
