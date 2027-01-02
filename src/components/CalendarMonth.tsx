import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { Pressable, Text, View, type ViewStyle } from 'react-native';

import { useLabels } from '../config/hooks';
import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { SkinBox } from '../skin/SkinBox';
import type { Theme } from '../theme/createTheme';
import { ChevronIndicator } from './ChevronIndicator';

export type CalendarMark = 'filled' | 'dashed';

export type CalendarDay = {
  key: string;
  label: string;
  inMonth: boolean;
  isToday: boolean;
  selected: boolean;
  disabled: boolean;
  mark?: CalendarMark;
  accessibilityLabel?: string;
};

export type CalendarMonthProps = {
  monthLabel: string;
  onMonthPress: () => void;
  onPrevious: () => void;
  onNext: () => void;
  weekdayLabels: string[];
  days: CalendarDay[];
  onDayPress: (key: string) => void;
  legend?: { mark: CalendarMark; label: string }[];
};

export type CalendarDayFaceProps = Omit<CalendarDay, 'key' | 'accessibilityLabel'>;

export function calendarMarkStyle(theme: Theme, mark: CalendarMark): ViewStyle {
  return mark === 'filled'
    ? { backgroundColor: theme.colors.tint.primary10 }
    : { borderWidth: 1.5, borderStyle: 'dashed', borderColor: theme.colors.accent.primary };
}

function PlatedCalendarDayFace({
  label,
  inMonth,
  isToday,
  selected,
  disabled,
  mark,
}: CalendarDayFaceProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();
  const displayFont = useDisplayFont();

  if (selected) {
    return (
      <View className="relative h-10 w-10 items-center justify-center">
        <View
          className="absolute inset-0 rounded-full"
          style={{
            backgroundColor: skin.tones.yellow.fill,
            borderColor: skin.outlineColor,
            borderWidth: skin.outline.regular,
            borderRadius: theme.borderRadius.tag,
          }}
        />
        <Text
          className="relative z-10 text-sm font-semibold"
          style={[displayFont, { color: skin.tones.yellow.ink }]}
        >
          {label}
        </Text>
      </View>
    );
  }

  return (
    <View
      className={`h-10 w-10 items-center justify-center rounded-full ${
        isToday && !mark ? 'border border-accent-primary' : ''
      }`}
      style={[
        mark ? calendarMarkStyle(theme, mark) : undefined,
        { borderRadius: theme.borderRadius.tag },
      ]}
    >
      <Text
        className={`text-sm ${mark || isToday ? 'font-semibold' : 'font-medium'} ${
          !inMonth || disabled ? 'text-text-secondary' : 'text-text-primary'
        }`}
      >
        {label}
      </Text>
    </View>
  );
}

const DayFace = overridable('CalendarMonth.Day', PlatedCalendarDayFace);

export function CalendarMonth({
  monthLabel,
  onMonthPress,
  onPrevious,
  onNext,
  weekdayLabels,
  days,
  onDayPress,
  legend,
}: CalendarMonthProps) {
  const theme = useTheme();
  const labels = useLabels();
  const displayFont = useDisplayFont();

  return (
    <SkinBox
      className="rounded-card border bg-bg-card p-5"
      style={{ borderColor: theme.colors.background.ink5 }}
    >
      <View className="mb-6 flex-row items-center justify-between px-1">
        <Pressable
          className="min-w-0 shrink flex-row items-center gap-1 rounded-control px-2 py-1"
          accessibilityRole="button"
          onPress={onMonthPress}
        >
          <Text
            className="min-w-0 shrink text-base font-semibold text-text-primary"
            numberOfLines={1}
            style={displayFont}
          >
            {monthLabel}
          </Text>
          <ChevronIndicator
            compact
            icon={ChevronDown}
            size={theme.iconSize.sm}
            color={theme.colors.text.secondary}
          />
        </Pressable>
        <View className="shrink-0 flex-row items-center gap-1">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={labels.previousMonth}
            className="rounded-full p-1"
            onPress={onPrevious}
          >
            <ChevronIndicator
              compact
              icon={ChevronLeft}
              size={theme.iconSize.md}
              color={theme.colors.text.secondary}
            />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={labels.nextMonth}
            className="rounded-full p-1"
            onPress={onNext}
          >
            <ChevronIndicator
              compact
              icon={ChevronRight}
              size={theme.iconSize.md}
              color={theme.colors.text.secondary}
            />
          </Pressable>
        </View>
      </View>

      <View className="mb-4 flex-row">
        {weekdayLabels.map((day, index) => (
          <View key={index} className="flex-1">
            <Text className="text-center text-xs font-semibold text-text-secondary">{day}</Text>
          </View>
        ))}
      </View>

      <View className="flex-row flex-wrap">
        {days.map(({ key, accessibilityLabel, ...face }) => (
          <Pressable
            key={key}
            className="h-10 items-center justify-center"
            style={{ width: '14.28%' }}
            disabled={face.disabled}
            accessibilityRole="button"
            accessibilityState={{ selected: face.selected, disabled: face.disabled }}
            accessibilityLabel={accessibilityLabel}
            onPress={() => onDayPress(key)}
          >
            <DayFace {...face} />
          </Pressable>
        ))}
      </View>

      {legend && legend.length > 0 ? (
        <View
          className="mt-4 flex-row flex-wrap items-center justify-center"
          style={{ gap: theme.spacing.gap.lg }}
        >
          {legend.map(({ mark, label }) => (
            <View key={mark} className="flex-row items-center gap-2">
              <View className="h-4 w-4 rounded-full" style={calendarMarkStyle(theme, mark)} />
              <Text className="text-xs font-medium text-text-secondary">{label}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </SkinBox>
  );
}
