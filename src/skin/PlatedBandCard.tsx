import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import type { ToneName } from '../theme/skin';
import { PlatedList } from './PlatedList';
import { usePressTravel } from './usePressTravel';

const HEADER_LAYOUTS = {
  early: { row: 'flex-wrap', title: 'grow basis-[150px]' },
  whenNeeded: { row: 'flex-wrap', title: 'shrink grow basis-auto' },
  never: { row: '', title: 'shrink grow basis-0' },
};

type PlatedBandCardProps = {
  tone: ToneName;
  plateTone?: ToneName;
  title: string;
  titleStruck?: boolean;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  children: ReactNode;
  trailingWraps?: keyof typeof HEADER_LAYOUTS;
  ruled?: boolean;
  onPress?: () => void;
  testID?: string;
};

export function PlatedBandCard({
  tone,
  plateTone,
  title,
  titleStruck = false,
  subtitle,
  leading,
  trailing,
  children,
  trailingWraps = 'early',
  ruled = false,
  onPress,
  testID,
}: PlatedBandCardProps) {
  const displayFont = useDisplayFont();
  const { fill, ink, inkSoft } = usePlatedSkin().tones[tone];
  const press = usePressTravel();
  const layout = HEADER_LAYOUTS[trailingWraps];

  const heading = (
    <>
      {leading}
      <View className={`min-w-0 ${layout.title}`}>
        <Text
          accessibilityRole="header"
          className="pr-1 text-base font-semibold"
          style={[
            { color: ink, textDecorationLine: titleStruck ? 'line-through' : 'none' },
            displayFont,
          ]}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text className="text-xs font-semibold" style={{ color: inkSoft }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
    </>
  );

  const card = (
    <PlatedList
      plateTone={plateTone}
      press={onPress ? press.progress : undefined}
      testID={testID}
      header={
        <View
          className={`flex-row items-center gap-2 px-3 py-3 ${layout.row}`}
          style={{ backgroundColor: fill }}
        >
          {trailingWraps === 'whenNeeded' ? (
            <View className="min-w-0 shrink grow basis-auto flex-row items-center gap-2">
              {heading}
            </View>
          ) : (
            heading
          )}
          {trailing ? <View className="ml-auto shrink-0 flex-row gap-1">{trailing}</View> : null}
        </View>
      }
    >
      {ruled ? children : <View>{children}</View>}
    </PlatedList>
  );

  return onPress ? (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      onPressIn={press.onPressIn}
      onPressOut={press.onPressOut}
    >
      {card}
    </Pressable>
  ) : (
    card
  );
}
