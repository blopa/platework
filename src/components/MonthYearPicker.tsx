import { Pressable, ScrollView, Text, View } from 'react-native';

import { useLabels } from '../config/hooks';
import { useTheme } from '../hooks/useTheme';
import { SkinBox, SkinPressable } from '../skin/SkinBox';
import { Button } from './Button';

export type MonthYearPickerProps = {
  title: string;
  monthHeading: string;
  yearHeading: string;
  months: string[];
  selectedMonth: number;
  onMonthPress: (index: number) => void;
  years: number[];
  selectedYear: number;
  onYearPress: (year: number) => void;
  cancelLabel?: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function MonthYearPicker({
  title,
  monthHeading,
  yearHeading,
  months,
  selectedMonth,
  onMonthPress,
  years,
  selectedYear,
  onYearPress,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
}: MonthYearPickerProps) {
  const theme = useTheme();
  const labels = useLabels();

  return (
    <SkinBox
      className="rounded-card border bg-bg-card p-6"
      style={{ borderColor: theme.colors.background.ink10 }}
    >
      <Text className="mb-4 text-lg font-semibold text-text-primary">{title}</Text>

      <View className="mb-6">
        <Text className="mb-3 text-sm font-semibold text-text-secondary">{monthHeading}</Text>
        <View className="flex-row flex-wrap" style={{ gap: theme.spacing.gap.sm }}>
          {months.map((month, index) => (
            <SkinPressable
              tone={selectedMonth === index ? 'primary' : 'neutral'}
              accessibilityRole="button"
              accessibilityState={{ selected: selectedMonth === index }}
              key={index}
              className={`flex-1 rounded-control border px-3 py-2 ${
                selectedMonth === index ? 'border-accent-primary bg-tint-primary' : ''
              }`}
              style={{
                borderColor:
                  selectedMonth === index
                    ? theme.colors.accent.primary
                    : theme.colors.background.ink10,
                backgroundColor:
                  selectedMonth === index
                    ? theme.colors.tint.primary10
                    : theme.colors.background.tint,
                minWidth: '30%',
                maxWidth: '30%',
              }}
              onPress={() => onMonthPress(index)}
            >
              <Text
                className={`text-center text-sm font-medium ${
                  selectedMonth === index ? 'text-accent-primary' : 'text-text-primary'
                }`}
              >
                {month}
              </Text>
            </SkinPressable>
          ))}
        </View>
      </View>

      <View>
        <Text className="mb-3 text-sm font-semibold text-text-secondary">{yearHeading}</Text>
        <ScrollView
          className="max-h-48 rounded-control border"
          style={{
            borderColor: theme.colors.background.ink10,
            backgroundColor: theme.colors.background.tint,
          }}
          showsVerticalScrollIndicator={false}
        >
          {years.map((year) => (
            <Pressable
              key={year}
              accessibilityRole="button"
              accessibilityState={{ selected: selectedYear === year }}
              className={`border-b px-4 py-3 ${selectedYear === year ? 'bg-tint-primary' : ''}`}
              style={{
                borderBottomColor: theme.colors.background.ink5,
              }}
              onPress={() => onYearPress(year)}
            >
              <Text
                className={`text-base font-medium ${
                  selectedYear === year ? 'text-accent-primary' : 'text-text-primary'
                }`}
              >
                {year}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View className="mt-6 flex-row items-stretch gap-3">
        <Button
          label={cancelLabel || labels.cancel}
          variant="outline"
          size="sm"
          width="flex-1"
          onPress={onCancel}
        />
        <Button
          label={confirmLabel}
          variant="gradientCta"
          size="sm"
          width="flex-1"
          onPress={onConfirm}
        />
      </View>
    </SkinBox>
  );
}
