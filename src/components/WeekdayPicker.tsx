import { Pressable, type StyleProp, Text, View, type ViewStyle } from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';

export type WeekdayPickerProps = {
  days: string[];
  dayNames?: string[];
  selectedDays: number[];
  onToggleDay: (index: number) => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

function PlatedWeekdayPicker({
  days,
  dayNames,
  selectedDays,
  onToggleDay,
  className,
  style,
}: WeekdayPickerProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const { tones } = skin;

  return (
    <View
      className={className}
      style={[
        {
          flexDirection: 'row',
          flexWrap: 'wrap',
          rowGap: theme.spacing.gap.sm,
          justifyContent: 'space-between',
          alignItems: 'center',
        },
        style,
      ]}
    >
      {days.map((day, index) => {
        const isSelected = selectedDays.includes(index);
        return (
          <Pressable
            key={`${day}-${index}`}
            accessibilityRole="checkbox"
            accessibilityLabel={dayNames?.[index] ?? day}
            accessibilityState={{ checked: isSelected }}
            aria-checked={isSelected}
            onPress={() => onToggleDay(index)}
          >
            {({ pressed }) => (
              <View
                style={{
                  width: theme.size['10'],
                  height: theme.size['10'],
                  borderRadius: theme.borderRadius.full,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: isSelected ? tones.primary.fill : tones.dark.fill,
                  borderWidth: skin.outline.regular,
                  borderColor: skin.outlineColor,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                }}
              >
                <Text
                  style={{
                    fontSize: theme.typography.fontSize.xs,
                    fontWeight: theme.typography.fontWeight.bold,
                    color: isSelected ? tones.primary.ink : tones.dark.ink,
                  }}
                >
                  {day}
                </Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

export const WeekdayPicker = overridable('WeekdayPicker', PlatedWeekdayPicker);
