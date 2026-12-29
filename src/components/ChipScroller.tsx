import {
  Children,
  isValidElement,
  type ReactNode,
  type Ref,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  ScrollView,
  type ScrollViewInstance,
  type ScrollViewProps,
  View,
  type ViewStyle,
} from 'react-native';

import { overridable } from '../config/overridable';
import { useSurfaceColor } from '../context/SurfaceColorContext';
import { useTheme } from '../hooks/useTheme';
import { hidesContentToTheRight } from '../utils/scrollOverflow';
import { type FadeStop, SurfaceFade } from './SurfaceFade';

const EDGE_FADE_WIDTH = 40;
const EDGE_FADE_STOPS: readonly FadeStop[] = [
  { at: 0, opacity: 0 },
  { at: 0.35, opacity: 0.35 },
  { at: 0.7, opacity: 0.75 },
  { at: 1, opacity: 1 },
];

const ChipRowScrollView = overridable<ScrollViewProps & { ref?: Ref<ScrollViewInstance> }>(
  'ChipScroller.ScrollView',
  ScrollView
);

export type ChipScrollerProps = {
  children: ReactNode;
  accessibilityRole?: 'radiogroup';
  accessibilityLabel?: string;
  gap?: number;
  verticalPadding?: number;
  contentContainerStyle?: ViewStyle;
  testID?: string;
  fadeTestID?: string;
};

export function ChipScroller({
  children,
  accessibilityRole,
  accessibilityLabel,
  gap,
  verticalPadding,
  contentContainerStyle,
  testID,
  fadeTestID,
}: ChipScrollerProps) {
  const theme = useTheme();
  const surface = useSurfaceColor();
  const [viewportWidth, setViewportWidth] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const [ends, setEnds] = useState<Record<string, number>>({});
  const scrollRef = useRef<ScrollViewInstance>(null);
  const offsetRef = useRef(0);

  const items = Children.toArray(children).filter((child) =>
    isValidElement<{ selected?: boolean }>(child)
  );
  const selectedKey = items.find((item) => item.props.selected)?.key;
  const selectedEnd = selectedKey ? (ends[selectedKey] ?? 0) : 0;

  useEffect(() => {
    const target = selectedEnd + EDGE_FADE_WIDTH - viewportWidth;
    if (selectedEnd > 0 && viewportWidth > 0 && target > offsetRef.current) {
      scrollRef.current?.scrollTo({ x: target, animated: false });
    }
  }, [selectedEnd, viewportWidth]);

  return (
    <View>
      <ChipRowScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        onLayout={(event) => setViewportWidth(event.nativeEvent.layout.width)}
        onContentSizeChange={(width) => setContentWidth(width)}
        onScroll={(event) => {
          offsetRef.current = event.nativeEvent.contentOffset.x;
          setOffsetX(offsetRef.current);
        }}
        scrollEventThrottle={32}
        contentContainerStyle={{
          gap: gap ?? theme.spacing.gap.sm,
          paddingVertical: verticalPadding,
          ...contentContainerStyle,
        }}
        className="flex-row"
        accessibilityRole={accessibilityRole}
        accessibilityLabel={accessibilityLabel}
        testID={testID}
      >
        {items.map((item) => (
          <View
            key={item.key}
            onLayout={({ nativeEvent: { layout } }) => {
              const end = layout.x + layout.width;
              setEnds((known) =>
                known[item.key!] === end ? known : { ...known, [item.key!]: end }
              );
            }}
          >
            {item}
          </View>
        ))}
      </ChipRowScrollView>
      {hidesContentToTheRight(viewportWidth, contentWidth, offsetX) ? (
        <SurfaceFade
          color={surface}
          direction="right"
          stops={EDGE_FADE_STOPS}
          testID={fadeTestID}
          style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: EDGE_FADE_WIDTH }}
        />
      ) : null}
    </View>
  );
}
