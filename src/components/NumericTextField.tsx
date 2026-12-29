import { type ReactNode, useRef, useState } from 'react';
import type { StyleProp, TextInputInstance, ViewStyle } from 'react-native';
import { Platform, Text, TextInput, View } from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinSurface } from '../skin/SkinSurface';

export type NumericTextFieldSize = 'hero' | 'field' | 'cell';

export type NumericTextFieldProps = {
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  accessibilityLabel: string;
  accessibilityHint?: string;
  size?: NumericTextFieldSize;
  width?: number;
  integer?: boolean;
  placeholder?: string;
  marked?: boolean;
  invalid?: boolean;
  surface?: boolean;
  editable?: boolean;
  testID?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export type NumericTextFieldBoxProps = {
  size: NumericTextFieldSize;
  width?: number;
  minHeight: number;
  surface: boolean;
  focused: boolean;
  invalid: boolean;
  marked: boolean;
  children: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedBox({
  width,
  minHeight,
  surface,
  focused,
  invalid,
  children,
  className,
  style,
}: NumericTextFieldBoxProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const accent = skin.tones.primary.fill;

  let faceStyle: ViewStyle = {};
  if (!surface) {
    faceStyle = { backgroundColor: 'transparent', borderWidth: 0 };
  } else if (invalid) {
    faceStyle = { borderColor: theme.colors.status.error, borderWidth: skin.outline.strong };
  } else if (focused) {
    faceStyle = { borderColor: accent, borderWidth: skin.outline.strong };
  }

  return (
    <SkinSurface
      tone="dark"
      plate="none"
      outline={surface ? 'regular' : 'none'}
      tier="rect"
      radius={theme.borderRadius.control}
      className={className}
      style={[{ width: width ?? '100%' }, style]}
      faceStyle={[{ minHeight, justifyContent: 'center' }, faceStyle]}
    >
      {children}
    </SkinSurface>
  );
}

const NumericTextFieldBox = overridable('NumericTextField.Box', PlatedBox);

/**
 * A centered, string-valued numeric input. It holds the user's text verbatim — the caller parses
 * it with the locale helpers — so an empty field can mean "not rated" instead of collapsing to 0,
 * which is what the number-valued steppers (`StepperInput`) would do.
 *
 * The placeholder is drawn by this component, never handed to the native input: on Android a
 * centered `TextInput` with a native placeholder put the caret at the far edge of an empty field
 * on first focus, and only moved it to the middle once a digit was typed. It is also hidden while
 * the field is focused, so an empty focused field shows only the caret.
 */
export function NumericTextField({
  value,
  onChangeText,
  onBlur,
  accessibilityLabel,
  accessibilityHint,
  size = 'field',
  width,
  integer = false,
  placeholder,
  marked = false,
  invalid = false,
  surface = size !== 'hero',
  editable = true,
  testID,
  className,
  style,
}: NumericTextFieldProps) {
  const theme = useTheme();
  const accent = usePlatedSkin().tones.primary.fill;
  const inputRef = useRef<TextInputInstance>(null);
  const [focused, setFocused] = useState(false);

  const metrics = {
    hero: { fontSize: theme.typography.fontSize['5xl'], minHeight: 64 },
    field: { fontSize: theme.typography.fontSize.xl, minHeight: 48 },
    cell: { fontSize: theme.typography.fontSize.lg, minHeight: 44 },
  }[size];
  const weight =
    size === 'hero' ? theme.typography.fontWeight.bold : theme.typography.fontWeight.semibold;
  const showPlaceholder = placeholder != null && value === '' && !focused;

  return (
    <NumericTextFieldBox
      size={size}
      width={width}
      minHeight={metrics.minHeight}
      surface={surface}
      focused={focused}
      invalid={invalid}
      marked={marked}
      className={className}
      style={style}
    >
      <TextInput
        ref={inputRef}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        testID={testID}
        value={value}
        editable={editable}
        onChangeText={onChangeText}
        keyboardType={integer ? 'number-pad' : 'decimal-pad'}
        inputMode={integer ? 'numeric' : 'decimal'}
        // Android's native select-on-focus is unreliable; select explicitly instead, as the theme
        // `TextInput` does.
        selectTextOnFocus={Platform.OS === 'ios'}
        onFocus={() => {
          setFocused(true);
          if (Platform.OS === 'android' && value) {
            inputRef.current?.setSelection(0, value.length);
          }
        }}
        onBlur={() => {
          setFocused(false);
          onBlur?.();
        }}
        style={{
          minHeight: metrics.minHeight,
          padding: 0,
          color: marked ? accent : theme.colors.text.primary,
          fontSize: metrics.fontSize,
          fontWeight: weight,
          fontVariant: ['tabular-nums'],
          textAlign: 'center',
        }}
      />
      {showPlaceholder ? (
        <View
          pointerEvents="none"
          className="absolute inset-0 items-center justify-center"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <Text
            style={{
              color: theme.colors.text.tertiary,
              fontSize: metrics.fontSize,
              fontWeight: weight,
              fontVariant: ['tabular-nums'],
            }}
          >
            {placeholder}
          </Text>
        </View>
      ) : null}
    </NumericTextFieldBox>
  );
}
