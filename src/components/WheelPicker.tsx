import { useCallback, useEffect, useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { NativeScrollEvent, NativeSyntheticEvent, ScrollView, View } from 'react-native';

import {
  WHEEL_PICKER_ROW_HEIGHT,
  WHEEL_PICKER_VISIBLE_ROWS,
  WheelPickerBand,
  wheelPickerIndexAt,
  wheelPickerLayout,
  type WheelPickerProps,
  WheelPickerRows,
} from './wheelPickerParts';

export function WheelPicker({
  items,
  selectedIndex,
  onSelect,
  suffix,
  rowHeight = WHEEL_PICKER_ROW_HEIGHT,
  visibleRows = WHEEL_PICKER_VISIBLE_ROWS,
}: WheelPickerProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const [displayIndex, setDisplayIndex] = useState(selectedIndex);
  const { inset, frame } = wheelPickerLayout(rowHeight, visibleRows);

  useEffect(() => {
    const timer = setTimeout(() => {
      scrollRef.current?.scrollTo({ y: selectedIndex * rowHeight, animated: false });
      setDisplayIndex(selectedIndex);
    }, 50);
    return () => clearTimeout(timer);
  }, [selectedIndex, rowHeight]);

  const handleScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = wheelPickerIndexAt(e.nativeEvent.contentOffset.y, rowHeight, items.length);
      setDisplayIndex(index);
      onSelect(index);
    },
    [items.length, onSelect, rowHeight]
  );

  return (
    <View style={frame}>
      <WheelPickerBand inset={inset} />
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ paddingVertical: inset }}
        decelerationRate="fast"
        nestedScrollEnabled
        onMomentumScrollEnd={handleScrollEnd}
        onScrollEndDrag={handleScrollEnd}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
        snapToInterval={rowHeight}
      >
        <WheelPickerRows
          items={items}
          selectedIndex={displayIndex}
          onPressRow={(index) => {
            scrollRef.current?.scrollTo({ y: index * rowHeight, animated: true });
            setDisplayIndex(index);
            onSelect(index);
          }}
          suffix={suffix}
          rowHeight={rowHeight}
          visibleRows={visibleRows}
        />
      </ScrollView>
    </View>
  );
}
