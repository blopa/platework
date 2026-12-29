import { Check, Minus } from 'lucide-react-native';
import { Text, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { PlatedOptionCard, PlatedOptionIndicator } from '../skin/PlatedOptionRow';

export type RadioCardPoint = {
  text: string;
  kind: 'plus' | 'minus';
};

export type RadioCardProps = {
  title: string;
  badge?: string;
  price?: string;
  points: readonly RadioCardPoint[];
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
  testID?: string;
  index?: number;
};

export function radioCardAccessibility({
  title,
  price,
  selected,
  disabled,
}: Pick<RadioCardProps, 'title' | 'price' | 'selected' | 'disabled'>) {
  return {
    accessibilityRole: 'radio' as const,
    accessibilityLabel: [title, price].filter(Boolean).join(', '),
    accessibilityState: { checked: selected, disabled },
    // react-native-web does not map accessibilityState to aria-checked; web needs both.
    'aria-checked': selected,
    'aria-disabled': disabled,
  };
}

export function radioCardPointIcon(kind: RadioCardPoint['kind']) {
  return kind === 'plus' ? Check : Minus;
}

function PlatedRadioCard({
  title,
  badge,
  price,
  points,
  selected,
  onPress,
  disabled,
  testID,
  index = 0,
}: RadioCardProps) {
  const displayFont = useDisplayFont();

  return (
    <PlatedOptionCard
      index={index}
      selected={selected}
      still={disabled}
      disabled={disabled}
      {...radioCardAccessibility({ title, price, selected, disabled })}
      testID={testID}
      onPress={onPress}
    >
      {({ ink, inkSoft }) => (
        <>
          <View className="min-w-0 flex-1 gap-2">
            <View className="flex-row flex-wrap items-center gap-x-2 gap-y-1">
              <Text className="text-lg font-bold" style={[displayFont, { color: ink }]}>
                {title}
              </Text>
              {badge ? (
                <Text className="text-xs font-semibold" style={{ color: ink }}>
                  {badge}
                </Text>
              ) : null}
            </View>
            {price ? (
              <Text className="text-sm font-semibold tabular-nums" style={{ color: ink }}>
                {price}
              </Text>
            ) : null}
            {points.map((point) => {
              const PointIcon = radioCardPointIcon(point.kind);

              return (
                <View key={point.text} className="flex-row items-start gap-2">
                  <View className="shrink-0 pt-0.5">
                    <PointIcon size={16} color={inkSoft} />
                  </View>
                  <Text className="min-w-0 flex-1 text-sm" style={{ color: inkSoft }}>
                    {point.text}
                  </Text>
                </View>
              );
            })}
          </View>
          <View className="shrink-0">
            <PlatedOptionIndicator selected={selected} round />
          </View>
        </>
      )}
    </PlatedOptionCard>
  );
}

export const RadioCard = overridable('RadioCard', PlatedRadioCard);
