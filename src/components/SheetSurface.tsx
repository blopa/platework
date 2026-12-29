import type { ReactNode, Ref } from 'react';
import type { StyleProp } from 'react-native';
import Animated from 'react-native-reanimated';

import { overridable } from '../config/overridable';
import { useTheme } from '../hooks/useTheme';
import { MemphisBackground } from '../skin/MemphisBackground';
import { SkinSurface } from '../skin/SkinSurface';

import { sheetSurfaceColor } from './sheetSurfaceColor';

export type SheetSurfaceProps = {
  ref?: Ref<any>;
  /** For a sheet with its own scroller, whose explicit height the plate has to fill. */
  fills?: boolean;
  style?: StyleProp<any>;
  children: ReactNode;
};

function PlatedSheetSurface({ ref, fills = false, style, children }: SheetSurfaceProps) {
  const theme = useTheme();

  return (
    <Animated.View
      ref={ref}
      style={[
        {
          borderTopWidth: 0,
          borderColor: theme.colors.border.dark,
          backgroundColor: sheetSurfaceColor(theme),
          overflow: 'hidden',
          borderTopLeftRadius: theme.borderRadius['3xl'],
          borderTopRightRadius: theme.borderRadius['3xl'],
          width: '100%',
        },
        style,
      ]}
    >
      <SkinSurface
        testID="sheet-surface"
        tone="dark"
        plate="none"
        outline="strong"
        radius={theme.borderRadius['3xl']}
        constrainContent
        style={{ flexShrink: 1, flexGrow: fills ? 1 : undefined }}
        faceStyle={{
          borderBottomWidth: 0,
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
        }}
      >
        <MemphisBackground surface="sheet" />
        {children}
      </SkinSurface>
    </Animated.View>
  );
}

export const SheetSurface = overridable('SheetSurface', PlatedSheetSurface);
