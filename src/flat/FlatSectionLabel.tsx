import { View } from 'react-native';

import {
  sectionLabelColor,
  type SectionLabelProps,
  SectionLabelText,
} from '../components/SectionLabel';
import { useTheme } from '../hooks/useTheme';

export function FlatSectionLabel({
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
  const color = sectionLabelColor(theme.colors, tone, size);

  return (
    <View className={`flex-row items-center gap-1.5 ${className ?? ''}`} style={style}>
      {Icon ? <Icon size={theme.iconSize.sm} color={color} /> : null}
      <SectionLabelText size={size} required={required} textStyle={textStyle} color={color}>
        {children}
      </SectionLabelText>
    </View>
  );
}
