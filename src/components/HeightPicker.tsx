import { Text, View } from 'react-native';

import { useTheme } from '../hooks/useTheme';
import { SkinBox } from '../skin/SkinBox';
import { WheelPicker } from './WheelPicker';

export type HeightPickerLabels = {
  caption: string;
  feet: string;
  inches: string;
};

export type HeightPickerProps = {
  /** Total inches. */
  value: number;
  onChange: (totalInches: number) => void;
  labels: HeightPickerLabels;
};

const MAX_FEET = 8;
const FEET_ITEMS = Array.from({ length: MAX_FEET }, (_, i) => String(i + 1));
const INCHES_ITEMS = Array.from({ length: 12 }, (_, i) => String(i).padStart(2, '0'));

/** The nearest height, in total inches, that the wheels can show: 1 ft 0 in to 8 ft 11 in. */
export function clampHeightInches(totalInches: number): number {
  const total = Math.round(totalInches);
  const feet = Math.max(1, Math.min(MAX_FEET, Math.floor(total / 12)));
  const inches = Math.max(0, Math.min(11, total % 12));

  return feet * 12 + inches;
}

/** A large height readout over feet and inch wheels, without the sheet around it. */
export function HeightPicker({ value, onChange, labels }: HeightPickerProps) {
  const theme = useTheme();
  const shown = clampHeightInches(value);
  const feet = Math.floor(shown / 12);
  const inches = shown % 12;

  const cardBg = theme.colors.background.card;
  const textMuted = theme.colors.text.secondary;
  const readoutStyle = {
    color: theme.colors.text.primary,
    fontSize: 80,
    fontWeight: '300',
    letterSpacing: -2,
    lineHeight: 88,
  } as const;
  const unitStyle = {
    color: theme.colors.accent.primary,
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 36,
    marginBottom: 10,
    marginLeft: 4,
  } as const;

  return (
    <View className="flex-1 items-center px-5 pt-8">
      <View className="mb-8 items-center">
        <View className="flex-row items-end">
          <Text style={readoutStyle}>{feet}</Text>
          <Text style={[unitStyle, { marginRight: 12 }]}>ft</Text>
          <Text style={readoutStyle}>{String(inches).padStart(2, '0')}</Text>
          <Text style={unitStyle}>in</Text>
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
            {labels.feet}
          </Text>
          <View style={{ width: 24 }} />
          <Text
            className="flex-1 text-center"
            style={{
              color: textMuted,
              fontSize: 10,
              fontWeight: '600',
            }}
          >
            {labels.inches}
          </Text>
        </View>

        <View className="flex-row items-center px-4 pb-2">
          <WheelPicker
            selectedIndex={feet - 1}
            items={FEET_ITEMS}
            onSelect={(index) => onChange((index + 1) * 12 + inches)}
            suffix=" ft"
          />
          <View style={{ width: 24 }} />
          <WheelPicker
            selectedIndex={inches}
            items={INCHES_ITEMS}
            onSelect={(index) => onChange(feet * 12 + index)}
            suffix=" in"
          />
        </View>
      </SkinBox>
    </View>
  );
}
