import { ChevronDown } from 'lucide-react-native';
import { ReactNode, useState } from 'react';
import { Pressable, type StyleProp, Text, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { useTheme } from '../hooks/useTheme';
import { FieldSurface } from '../skin/FieldSurface';
import { ChevronIndicator } from './ChevronIndicator';

export type PickerButtonProps = {
  label: string;
  icon: ReactNode;
  onPress: () => void;
  testID?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedPickerButton({ label, icon, onPress, testID, className, style }: PickerButtonProps) {
  const theme = useTheme();
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      className={className ? `w-full ${className}` : 'w-full'}
      style={style}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
    >
      <FieldSurface focused={pressed}>
        <View className="h-12 flex-row items-center justify-between px-4">
          <View className="min-w-0 flex-1 flex-row items-center gap-3">
            {icon}
            <Text className="flex-1 font-medium text-text-primary" numberOfLines={1}>
              {label}
            </Text>
          </View>
          <View className="shrink-0 justify-center pl-2">
            <ChevronIndicator
              compact
              icon={ChevronDown}
              size={theme.iconSize.lg}
              color={theme.colors.text.tertiary}
            />
          </View>
        </View>
      </FieldSurface>
    </Pressable>
  );
}

export const PickerButton = overridable('PickerButton', PlatedPickerButton);
