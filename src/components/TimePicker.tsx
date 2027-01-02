import { Pressable, Text, View } from 'react-native';

import { useDisplayFont } from '../hooks/useDisplayFont';
import { useTheme } from '../hooks/useTheme';
import { SkinBox } from '../skin/SkinBox';
import { isPlated } from '../theme/skin';
import { Button } from './Button';
import { SegmentedControl } from './SegmentedControl';
import {
  TIME_PICKER_HOURS,
  TIME_PICKER_MINUTES,
  timeControls,
  type TimePickerProps,
} from './timePickerParts';
import { WheelPicker } from './WheelPicker';

export type { TimePickerLabels, TimePickerProps } from './timePickerParts';

/** A large clock over hour and minute wheels, without the sheet around it. */
export function TimePicker({ value, onChange, labels }: TimePickerProps) {
  const theme = useTheme();
  const displayFont = useDisplayFont();
  const time = timeControls({ value, onChange });
  const period = time.isPm ? 'PM' : 'AM';

  const accentColor = theme.colors.accent.primary;
  const cardBg = theme.colors.background.card;
  const textPrimary = theme.colors.text.primary;
  const textMuted = theme.colors.text.secondary;
  const toggleBg = theme.colors.background.cardElevated;

  return (
    <View className="items-center px-5 pt-8">
      <View className="mb-5 items-center">
        <View className="flex-row items-end">
          <Text
            style={[
              {
                color: textPrimary,
                fontSize: 80,
                fontWeight: isPlated(theme.skin) ? '800' : '300',
                letterSpacing: -2,
                lineHeight: 88,
              },
              displayFont,
            ]}
          >
            {time.clock}
          </Text>
          <Text
            style={{
              color: accentColor,
              fontSize: 26,
              fontWeight: '700',
              lineHeight: 36,
              marginBottom: 10,
              marginLeft: 6,
            }}
          >
            {period}
          </Text>
        </View>
        <Text
          style={{
            color: textMuted,
            fontSize: 10,
            fontWeight: '600',
            marginTop: 4,
          }}
        >
          {labels.caption}
        </Text>
        <View className="mt-3">
          <Button
            label={labels.now}
            onPress={time.selectNow}
            size="sm"
            variant="secondary"
            width="auto"
          />
        </View>
      </View>

      <SkinBox
        className="w-full"
        style={{ backgroundColor: cardBg, borderRadius: 24, overflow: 'hidden' }}
      >
        <View className="flex-row px-6 pb-1 pt-5">
          <Text
            className="flex-1 text-center"
            style={{
              color: textMuted,
              fontSize: 10,
              fontWeight: '600',
            }}
          >
            {labels.hours}
          </Text>
          <View style={{ width: 36 }} />
          <Text
            className="flex-1 text-center"
            style={{
              color: textMuted,
              fontSize: 10,
              fontWeight: '600',
            }}
          >
            {labels.minutes}
          </Text>
        </View>

        <View className="flex-row items-center px-4 pb-2">
          <WheelPicker
            selectedIndex={time.hourIndex}
            items={TIME_PICKER_HOURS}
            onSelect={time.selectHour}
          />
          <Text
            style={{
              color: accentColor,
              fontSize: 30,
              fontWeight: '700',
              textAlign: 'center',
              width: 36,
            }}
          >
            :
          </Text>
          <WheelPicker
            selectedIndex={time.minuteIndex}
            items={TIME_PICKER_MINUTES}
            onSelect={time.selectMinute}
          />
        </View>

        {isPlated(theme.skin) ? (
          <View className="mx-4 mb-5">
            <SegmentedControl
              variant="pill"
              fullWidth
              options={[
                { value: 'AM', label: labels.am },
                { value: 'PM', label: labels.pm },
              ]}
              value={period}
              onValueChange={(next) => time.selectPeriod(next === 'PM')}
            />
          </View>
        ) : (
          <View
            className="mx-4 mb-5 flex-row overflow-hidden"
            style={{ backgroundColor: toggleBg, borderRadius: 9999 }}
          >
            {[false, true].map((pm) => {
              const isActive = time.isPm === pm;
              const periodLabel = pm ? labels.pm : labels.am;
              return (
                <Pressable
                  key={periodLabel}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: isActive }}
                  onPress={() => time.selectPeriod(pm)}
                  style={{ flex: 1 }}
                >
                  {isActive ? (
                    <View
                      style={{
                        alignItems: 'center',
                        backgroundColor: theme.colors.accent.primary,
                        borderRadius: 9999,
                        height: 44,
                        justifyContent: 'center',
                      }}
                    >
                      <Text
                        style={{
                          color: theme.colors.text.onAccent,
                          fontSize: 15,
                          fontWeight: '700',
                        }}
                      >
                        {periodLabel}
                      </Text>
                    </View>
                  ) : (
                    <View style={{ alignItems: 'center', height: 44, justifyContent: 'center' }}>
                      <Text style={{ color: textMuted, fontSize: 15, fontWeight: '600' }}>
                        {periodLabel}
                      </Text>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        )}
      </SkinBox>
    </View>
  );
}
