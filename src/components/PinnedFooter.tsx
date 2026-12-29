import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { useTheme } from '../hooks/useTheme';
import { SurfaceFade } from './SurfaceFade';

export type PinnedFooterProps = {
  children: ReactNode;
  onHeightChange?: (height: number) => void;
  topAccessory?: ReactNode;
  topAccessoryOverlap?: number;
  topAccessoryHeight?: number;
};

export function PinnedFooter({
  children,
  onHeightChange,
  topAccessory,
  topAccessoryOverlap = 0,
  topAccessoryHeight = 0,
}: PinnedFooterProps) {
  const theme = useTheme();
  const { full, subtle } = theme.colors.opacity;

  return (
    <View
      className="absolute bottom-0 left-0 right-0"
      pointerEvents="box-none"
      style={{
        paddingBottom: theme.spacing.padding.zero,
        paddingHorizontal: theme.spacing.padding.zero,
        backgroundColor: 'transparent',
      }}
    >
      <View
        pointerEvents="none"
        style={{ height: Math.max(0, topAccessoryHeight - topAccessoryOverlap) }}
      />
      <View
        onLayout={
          onHeightChange ? (event) => onHeightChange(event.nativeEvent.layout.height) : undefined
        }
      >
        <SurfaceFade
          color={theme.colors.background.primary}
          direction="down"
          stops={[
            { at: 0, opacity: subtle },
            { at: 1 / 3, opacity: full },
            { at: 2 / 3, opacity: full },
            { at: 1, opacity: 1 },
          ]}
          style={StyleSheet.absoluteFill}
        />
        <View
          className="px-6 pb-6 pt-6"
          style={{ paddingBottom: Platform.OS === 'web' ? theme.spacing.padding.lg : 0 }}
        >
          {children}
        </View>
      </View>
      {topAccessory ? (
        <View
          pointerEvents="box-none"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: topAccessoryHeight,
          }}
        >
          {topAccessory}
        </View>
      ) : null}
    </View>
  );
}
