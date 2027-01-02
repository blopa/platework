import { Pressable, Text, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';

export type WheelPickerProps = {
  items: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  suffix?: string;
  rowHeight?: number;
  visibleRows?: number;
};

export type WheelPickerBandProps = {
  inset: number;
};

export const WHEEL_PICKER_ROW_HEIGHT = 64;
export const WHEEL_PICKER_VISIBLE_ROWS = 3;

export function wheelPickerLayout(rowHeight: number, visibleRows: number) {
  return {
    inset: rowHeight * Math.floor((visibleRows - 1) / 2),
    frame: {
      flex: 1,
      height: rowHeight * visibleRows,
      overflow: 'hidden',
      position: 'relative',
    },
  } as const;
}

export function wheelPickerIndexAt(offsetY: number, rowHeight: number, count: number) {
  return Math.max(0, Math.min(Math.round(offsetY / rowHeight), count - 1));
}

export function wheelPickerBandFrame(inset: number) {
  return {
    bottom: inset,
    left: 0,
    position: 'absolute',
    right: 0,
    top: inset,
    zIndex: 0,
  } as const;
}

function opacityFor(distance: number, visibleRows: number) {
  if (distance === 0) {
    return 1;
  }

  if (distance === 1) {
    return visibleRows >= 5 ? 0.55 : 0.4;
  }

  return distance === 2 && visibleRows >= 5 ? 0.3 : 0.15;
}

function PlatedWheelPickerBand({ inset }: WheelPickerBandProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();

  return (
    <View
      pointerEvents="none"
      style={{
        backgroundColor: theme.colors.background.ink12,
        borderRadius: theme.borderRadius.tag,
        borderWidth: skin.outline.regular,
        borderColor: skin.tones.yellow.fill,
        ...wheelPickerBandFrame(inset),
      }}
    />
  );
}

export const WheelPickerBand = overridable('WheelPicker.Band', PlatedWheelPickerBand);

export function WheelPickerRows({
  items,
  selectedIndex,
  onPressRow,
  suffix,
  rowHeight,
  visibleRows,
}: {
  items: string[];
  selectedIndex: number;
  onPressRow: (index: number) => void;
  suffix?: string;
  rowHeight: number;
  visibleRows: number;
}) {
  const theme = useTheme();
  const displayFont = useDisplayFont();

  return items.map((item, index) => {
    const isSelected = index === selectedIndex;
    const opacity = opacityFor(Math.abs(index - selectedIndex), visibleRows);

    return (
      <Pressable
        key={item}
        accessibilityRole="button"
        accessibilityState={{ selected: isSelected }}
        onPress={() => onPressRow(index)}
        style={{ alignItems: 'center', height: rowHeight, justifyContent: 'center' }}
      >
        <Text
          style={[
            {
              color: isSelected ? theme.colors.text.primary : theme.colors.text.secondary,
              fontSize: 30,
              fontWeight: '600',
              opacity,
            },
            isSelected ? displayFont : undefined,
          ]}
        >
          {item}
          {suffix ? <Text style={{ fontSize: 16, fontWeight: '400' }}>{suffix}</Text> : null}
        </Text>
      </Pressable>
    );
  });
}
