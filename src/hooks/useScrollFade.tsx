import { type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import type { ScrollViewInstance, ViewStyle } from 'react-native';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { ScrollCueKey } from '../components/ScrollCueKey';
import { type FadeStop, SurfaceFade } from '../components/SurfaceFade';
import { useSurfaceColor } from '../context/SurfaceColorContext';

const CUE_FADE_STOPS: readonly FadeStop[] = [
  { at: 0, opacity: 0 },
  { at: 1, opacity: 1 },
];

export type ScrollCueVariant = 'full' | 'subtle';

export const SCROLL_CUE_FADE_MS = 200;

export function ScrollCueFadeIn({
  children,
  pointerEvents = 'box-none',
  style,
}: {
  children?: ReactNode;
  pointerEvents?: 'box-none' | 'none';
  style?: ViewStyle;
}) {
  const opacity = useSharedValue(0);
  const fadeStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  useEffect(() => {
    opacity.set(withTiming(1, { duration: SCROLL_CUE_FADE_MS }));
  }, [opacity]);

  return (
    <Animated.View pointerEvents={pointerEvents} style={[style, fadeStyle]}>
      {children}
    </Animated.View>
  );
}

const CUE_LOOK: Record<
  ScrollCueVariant,
  { fade: number; disc: number; icon: number; bottom: number; opacity: number }
> = {
  full: { fade: 80, disc: 44, icon: 22, bottom: 12, opacity: 0.6 },
  subtle: { fade: 32, disc: 24, icon: 16, bottom: 4, opacity: 0.5 },
};

export function useScrollFade(
  externalRef?: RefObject<ScrollViewInstance | null>,
  variant: ScrollCueVariant = 'full'
) {
  const look = CUE_LOOK[variant];
  const slop = (44 - look.disc) / 2;
  const surface = useSurfaceColor();
  const ownRef = useRef<ScrollViewInstance>(null);
  const scrollRef = externalRef ?? ownRef;
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [isScrollable, setIsScrollable] = useState(false);
  const layoutHeightRef = useRef(0);
  const contentHeightRef = useRef(0);
  const scrollOffsetYRef = useRef(0);
  const scrollTargetRef = useRef<number | object | null>(null);

  const updateScrollState = () => {
    const layoutHeight = layoutHeightRef.current;
    const contentHeight = contentHeightRef.current;
    setIsScrollable(contentHeight > layoutHeight + 8);
    setIsAtBottom(scrollOffsetYRef.current + layoutHeight >= contentHeight - 8);
  };

  const scrollProps = {
    ref: scrollRef,
    onLayout: ({ nativeEvent }: { nativeEvent: any }) => {
      // A new step or modal can mount a fresh scroller while this hook stays mounted.
      const target = nativeEvent.target;
      if (target != null && target !== scrollTargetRef.current) {
        if (scrollTargetRef.current !== null) {
          scrollOffsetYRef.current = 0;
        }

        scrollTargetRef.current = target;
      }

      layoutHeightRef.current = nativeEvent.layout.height;
      updateScrollState();
    },
    onContentSizeChange: (_w: number, h: number) => {
      contentHeightRef.current = h;
      updateScrollState();
    },
    onScroll: ({ nativeEvent }: { nativeEvent: any }) => {
      const { layoutMeasurement, contentOffset, contentSize } = nativeEvent;
      scrollOffsetYRef.current = contentOffset.y;
      layoutHeightRef.current = layoutMeasurement.height;
      contentHeightRef.current = contentSize.height;
      updateScrollState();
    },
    scrollEventThrottle: 16,
  };

  const FadeIndicator =
    isScrollable && !isAtBottom ? (
      <View
        pointerEvents="box-none"
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: look.fade }}
      >
        <ScrollCueFadeIn style={{ flex: 1 }}>
          <SurfaceFade
            color={surface}
            stops={CUE_FADE_STOPS}
            direction="down"
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: look.fade }}
          />
          <ScrollCueKey
            size={look.disc}
            iconSize={look.icon}
            opacity={look.opacity}
            hitSlop={{ top: slop, left: slop, right: slop, bottom: Math.min(slop, look.bottom) }}
            onPress={() => scrollRef.current?.scrollToEnd({ animated: true })}
            style={{ position: 'absolute', bottom: look.bottom, alignSelf: 'center' }}
          />
        </ScrollCueFadeIn>
      </View>
    ) : null;

  return { scrollProps, FadeIndicator, scrollRef };
}
