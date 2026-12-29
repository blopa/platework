import classNames from 'classnames';
import type { LucideIcon } from 'lucide-react-native';
import { forwardRef, ReactNode, useImperativeHandle, useRef, useState } from 'react';
import {
  type InputModeOptions,
  Platform,
  type StyleProp,
  Text,
  TextInput as RNTextInput,
  type TextInputInstance,
  type TextStyle,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';

import { overridable } from '../config/overridable';
import { useTheme } from '../hooks/useTheme';
import { FieldSurface } from '../skin/FieldSurface';

import { FieldError } from './FieldError';
import { IconButton } from './IconButton';

export type TextInputAction = {
  icon: LucideIcon;
  accessibilityLabel: string;
  onPress: () => void;
  color?: string;
};

export type TextInputProps = {
  label: ReactNode;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  inputMode?: InputModeOptions;
  icon?: ReactNode;
  action?: TextInputAction;
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  required?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  selectTextOnFocus?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  fixedLines?: number;
  editable?: boolean;
  maxLength?: number;
  error?: string | null;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export type TextInputLabelProps = {
  children: ReactNode;
  focused: boolean;
  className?: string;
  style?: StyleProp<TextStyle>;
};

export type TextInputBoxProps = {
  focused: boolean;
  invalid: boolean;
  multiline: boolean;
  children: ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedLabel({ children, className, style }: TextInputLabelProps) {
  return (
    <Text
      className={classNames('text-sm font-medium text-text-secondary', className)}
      style={style}
    >
      {children}
    </Text>
  );
}

const TextInputLabel = overridable('TextInput.Label', PlatedLabel);

function PlatedBox({ focused, invalid, multiline, children, className, style }: TextInputBoxProps) {
  return (
    <FieldSurface
      focused={focused}
      invalid={invalid}
      className={className}
      style={style}
      faceClassName={classNames(
        'w-full flex-row px-4',
        multiline ? 'min-h-12 items-start py-3' : 'h-12 items-center'
      )}
    >
      {children}
    </FieldSurface>
  );
}

const TextInputBox = overridable('TextInput.Box', PlatedBox);

export const TextInput = forwardRef<TextInputInstance, TextInputProps>(
  (
    {
      label,
      value,
      onChangeText,
      placeholder,
      inputMode,
      keyboardType = 'default',
      icon,
      action,
      secureTextEntry,
      autoCapitalize,
      onFocus,
      onBlur,
      required = false,
      selectTextOnFocus = true,
      multiline = false,
      numberOfLines = 4,
      fixedLines,
      editable = true,
      maxLength,
      error,
      className,
      style,
    },
    ref
  ) => {
    const theme = useTheme();
    const { fontScale } = useWindowDimensions();
    const lineHeight = theme.typography.fontSize.sm * theme.typography.lineHeight.normal;
    const inputRef = useRef<TextInputInstance>(null);
    const [focused, setFocused] = useState(false);

    useImperativeHandle(ref, () => inputRef.current!);

    const handleFocus = () => {
      setFocused(true);
      onFocus?.();
      if (Platform.OS === 'android' && selectTextOnFocus) {
        inputRef.current?.setSelection(0, value?.length ?? 0);
      }
    };

    const handleBlur = () => {
      setFocused(false);
      onBlur?.();
    };

    let trailing: ReactNode = null;
    if (action) {
      trailing = (
        <View
          className={classNames('absolute right-2 justify-center', {
            'bottom-0 top-0': !multiline,
            'top-1.5': multiline,
          })}
        >
          <IconButton
            icon={action.icon}
            accessibilityLabel={action.accessibilityLabel}
            onPress={action.onPress}
            size="sm"
            variant="ghost"
            color={action.color ?? theme.colors.text.secondary}
          />
        </View>
      );
    } else if (icon) {
      trailing = (
        <View
          className={classNames('absolute right-4 justify-center', {
            'bottom-0 top-0': !multiline,
            'top-3': multiline,
          })}
        >
          {icon}
        </View>
      );
    }

    return (
      <View className={classNames('flex-col gap-1.5', className)} style={style}>
        <View className="flex-row items-center">
          <TextInputLabel focused={focused}>{label}</TextInputLabel>
          {required ? <Text className="ml-1 text-sm font-medium text-status-error">*</Text> : null}
        </View>
        <TextInputBox focused={focused} invalid={Boolean(error)} multiline={multiline}>
          <RNTextInput
            ref={inputRef}
            accessibilityLabel={typeof label === 'string' ? label : undefined}
            className="flex-1 border-none bg-transparent p-0 pr-10 text-text-primary"
            placeholder={placeholder}
            placeholderTextColor={theme.colors.text.tertiary}
            value={value}
            onChangeText={onChangeText}
            inputMode={inputMode}
            keyboardType={keyboardType}
            secureTextEntry={secureTextEntry}
            autoCapitalize={autoCapitalize}
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={[
              { borderWidth: theme.borderWidth.none, minWidth: 0 },
              fixedLines
                ? {
                    fontSize: theme.typography.fontSize.sm,
                    lineHeight,
                    height: fixedLines * lineHeight * fontScale,
                  }
                : null,
            ]}
            selectTextOnFocus={Platform.select({ ios: selectTextOnFocus, default: false })}
            multiline={multiline}
            numberOfLines={multiline ? (fixedLines ?? numberOfLines) : undefined}
            textAlignVertical={multiline ? 'top' : 'center'}
            editable={editable}
            maxLength={maxLength}
          />
          {trailing}
        </TextInputBox>
        <FieldError message={error} />
      </View>
    );
  }
);

TextInput.displayName = 'TextInput';
