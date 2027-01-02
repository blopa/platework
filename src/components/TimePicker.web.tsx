import { Text, useWindowDimensions, View } from 'react-native';

import { useDisplayFont } from '../hooks/useDisplayFont';
import { useTheme } from '../hooks/useTheme';
import { SkinBox, SkinPressable, useSkinInk } from '../skin/SkinBox';
import { addOpacityToHex } from '../theme/createTheme';
import { isPlated } from '../theme/skin';
import { fitFontSize } from '../utils/fitText';
import { Button } from './Button';
import {
  TIME_PICKER_HOURS,
  TIME_PICKER_MINUTES,
  timeControls,
  type TimePickerProps,
} from './timePickerParts';
import { WheelPicker } from './WheelPicker';

export type { TimePickerLabels, TimePickerProps } from './timePickerParts';

const ITEM_HEIGHT = 52;
const VISIBLE_ITEMS = 5;
const WHEEL_WIDTH = 80;
const CLOCK_SIDE_PADDING = 20;
const CLOCK_PERIOD_LABEL_ROOM = 56;

/** A large clock over hour and minute wheels, without the sheet around it. */
export function TimePicker({ value, onChange, labels }: TimePickerProps) {
  const theme = useTheme();
  const displayFont = useDisplayFont();
  const plated = isPlated(theme.skin);
  const primaryInk = useSkinInk('primary');
  const { width: windowWidth } = useWindowDimensions();
  const time = timeControls({ value, onChange });

  const clockFontSize = fitFontSize(
    time.clock,
    windowWidth - CLOCK_SIDE_PADDING * 2 - CLOCK_PERIOD_LABEL_ROOM,
    theme.typography.fontSize['8xl']
  );
  const captionStyle = {
    fontSize: theme.typography.fontSize.xxs,
    color: addOpacityToHex(theme.colors.text.primary, 0.4),
    letterSpacing: 2,
  };

  return (
    <View className="flex-col items-center justify-start gap-8 bg-bg-primary px-5 pb-8 pt-4">
      <View className="items-center gap-2">
        <View className="flex-row items-end">
          <Text
            className="font-bold text-text-primary"
            style={[
              {
                fontSize: clockFontSize,
                textShadowColor: theme.colors.background.scrim30,
                textShadowOffset: { width: 0, height: 2 },
                textShadowRadius: plated ? 0 : 8,
                lineHeight: clockFontSize * 1.05,
              },
              displayFont,
            ]}
          >
            {time.clock}
          </Text>
          <Text
            className="mb-2 ml-2 font-bold"
            style={{
              fontSize: theme.typography.fontSize['2xl'],
              color: theme.colors.accent.primary,
            }}
          >
            {time.isPm ? 'PM' : 'AM'}
          </Text>
        </View>
        <Text className="font-semibold" style={captionStyle}>
          {labels.caption}
        </Text>
        <Button
          label={labels.now}
          onPress={time.selectNow}
          size="sm"
          variant="secondary"
          width="auto"
        />
      </View>

      <SkinBox
        className="w-full max-w-sm rounded-card px-5 py-5"
        style={{ backgroundColor: theme.colors.background.tint }}
      >
        <View className="mb-3 flex-row justify-around">
          <Text className="font-semibold" style={captionStyle}>
            {labels.hours}
          </Text>
          <Text className="font-semibold" style={captionStyle}>
            {labels.minutes}
          </Text>
        </View>

        <View className="flex-row items-center justify-around">
          <View className="flex-row" style={{ width: WHEEL_WIDTH }}>
            <WheelPicker
              items={TIME_PICKER_HOURS}
              selectedIndex={time.hourIndex}
              onSelect={time.selectHour}
              rowHeight={ITEM_HEIGHT}
              visibleRows={VISIBLE_ITEMS}
            />
          </View>

          <View className="items-center justify-center" style={{ height: ITEM_HEIGHT, width: 20 }}>
            <Text
              style={{
                color: theme.colors.accent.primary,
                fontSize: 28,
                fontWeight: '700',
              }}
            >
              :
            </Text>
          </View>

          <View className="flex-row" style={{ width: WHEEL_WIDTH }}>
            <WheelPicker
              items={TIME_PICKER_MINUTES}
              selectedIndex={time.minuteIndex}
              onSelect={time.selectMinute}
              rowHeight={ITEM_HEIGHT}
              visibleRows={VISIBLE_ITEMS}
            />
          </View>
        </View>

        <View
          className="mt-5 flex-row overflow-hidden rounded-full p-1"
          style={{ backgroundColor: theme.colors.background.ink10 }}
        >
          {[false, true].map((pm) => {
            const isActive = time.isPm === pm;

            return (
              <SkinPressable
                key={pm ? 'PM' : 'AM'}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                tone={isActive ? 'primary' : 'neutral'}
                onPress={() => time.selectPeriod(pm)}
                className="flex-1 items-center justify-center rounded-full py-3"
                style={isActive ? { backgroundColor: theme.colors.accent.primary } : undefined}
              >
                <Text
                  style={{
                    color: isActive
                      ? (primaryInk ?? theme.colors.background.primary)
                      : addOpacityToHex(theme.colors.text.primary, 0.5),
                    fontSize: theme.typography.fontSize.sm,
                    fontWeight: '700',
                  }}
                >
                  {pm ? labels.pm : labels.am}
                </Text>
              </SkinPressable>
            );
          })}
        </View>
      </SkinBox>
    </View>
  );
}
