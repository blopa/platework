import type { LucideIcon } from 'lucide-react-native';
import { type StyleProp, Text, type TextStyle, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';

export type SectionLabelTone = 'default' | 'accent';
export type SectionLabelSize = 'default' | 'question';

export type SectionLabelProps = {
  children: string;
  tone?: SectionLabelTone;
  size?: SectionLabelSize;
  required?: boolean;
  textStyle?: TextStyle;
  icon?: LucideIcon;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

type ThemeColors = ReturnType<typeof useTheme>['colors'];

export function sectionLabelColor(
  colors: ThemeColors,
  tone: SectionLabelTone,
  size: SectionLabelSize
): string {
  const restingColor = size === 'question' ? colors.text.primary : colors.text.secondary;

  return tone === 'accent' ? colors.accent.primary : restingColor;
}

export function SectionLabelText({
  children,
  size,
  required,
  textStyle,
  color,
}: {
  children: string;
  size: SectionLabelSize;
  required?: boolean;
  textStyle?: TextStyle;
  color: string;
}) {
  const theme = useTheme();
  const isQuestion = size === 'question';

  return (
    <Text
      accessibilityRole="header"
      className={isQuestion ? 'text-lg font-bold' : 'text-sm font-semibold'}
      style={[textStyle, { color }]}
    >
      {children}
      {required ? <Text style={{ color: theme.colors.status.error }}> *</Text> : null}
    </Text>
  );
}

function PlatedSectionLabel({
  children,
  tone = 'default',
  size = 'default',
  required,
  textStyle,
  icon: Icon,
  className,
  style,
}: SectionLabelProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const isQuestion = size === 'question';
  const color = sectionLabelColor(theme.colors, tone, size);

  return (
    <View className={`flex-row items-center gap-1.5 ${className ?? ''}`} style={style}>
      {Icon ? <Icon size={theme.iconSize.sm} color={color} /> : null}
      <View className="items-start gap-1">
        <SectionLabelText size={size} required={required} textStyle={textStyle} color={color}>
          {children}
        </SectionLabelText>
        <View
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
          style={{
            backgroundColor: skin.tones.primary.fill,
            height: skin.outline.strong,
            width: isQuestion ? 40 : 24,
          }}
        />
      </View>
    </View>
  );
}

export const SectionLabel = overridable('SectionLabel', PlatedSectionLabel);
