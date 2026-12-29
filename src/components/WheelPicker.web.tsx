import { useCallback, useEffect, useRef } from 'react';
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
  const { inset, frame } = wheelPickerLayout(rowHeight, visibleRows);

  const scrollToIndex = useCallback(
    (index: number, animated: boolean) => {
      scrollRef.current?.scrollTo({ y: index * rowHeight, animated });
    },
    [rowHeight]
  );

  useEffect(() => {
    const timer = setTimeout(() => scrollToIndex(selectedIndex, false), 100);
    return () => clearTimeout(timer);
  }, [selectedIndex, scrollToIndex]);

  // react-native-web never fires onMomentumScrollEnd or onScrollEndDrag, so select while scrolling
  const handleScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = wheelPickerIndexAt(e.nativeEvent.contentOffset.y, rowHeight, items.length);
      if (index !== selectedIndex) {
        onSelect(index);
      }
    },
    [items.length, onSelect, rowHeight, selectedIndex]
  );

  return (
    <View style={frame}>
      <WheelPickerBand inset={inset} />
      <ScrollView
        ref={scrollRef}
        contentContainerStyle={{ paddingVertical: inset }}
        nestedScrollEnabled
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        <WheelPickerRows
          items={items}
          selectedIndex={selectedIndex}
          onPressRow={(index) => {
            scrollToIndex(index, true);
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
