import Animated from 'react-native-reanimated';

import type { SheetSurfaceProps } from '../components/SheetSurface';
import { sheetSurfaceColor } from '../components/sheetSurfaceColor';
import { useTheme } from '../hooks/useTheme';

export function FlatSheetSurface({ ref, style, children }: SheetSurfaceProps) {
  const theme = useTheme();

  return (
    <Animated.View
      ref={ref}
      style={[
        {
          borderTopWidth: theme.borderWidth.thin,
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
      {children}
    </Animated.View>
  );
}
