import type { ReactNode } from 'react';
import { View } from 'react-native';

import { SurfaceColorProvider } from '../context/SurfaceColorContext';
import { useTheme } from '../hooks/useTheme';
import { DialogHeader } from './DialogHeader';
import { DialogSurface } from './DialogSurface';
import { ModalScrollBody } from './ModalScrollBody';
import { sheetSurfaceColor } from './sheetSurfaceColor';

export type CenteredDialogProps = {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  maxWidth?: number;
  maxHeight?: number;
  isLoading?: boolean;
  scrollable?: boolean;
};

export function CenteredDialog({
  title,
  subtitle,
  onClose,
  children,
  footer,
  maxWidth,
  maxHeight,
  isLoading = false,
  scrollable = false,
}: CenteredDialogProps) {
  const theme = useTheme();
  const body = <View className="p-5">{children}</View>;

  return (
    <DialogSurface
      maxWidth={maxWidth || theme.size['384']}
      maxHeight={scrollable ? maxHeight : undefined}
      flatClassName="rounded-card"
      flatStyle={{ backgroundColor: sheetSurfaceColor(theme) }}
      decor={[{ shape: 'sparks', tone: 'primary', anchor: 'topRight' }]}
      testID="centered-skin-surface"
    >
      <DialogHeader title={title} subtitle={subtitle} onClose={onClose} disabled={isLoading} />

      {scrollable ? (
        <SurfaceColorProvider color={sheetSurfaceColor(theme)}>
          <ModalScrollBody style={{ flexShrink: 1 }}>{body}</ModalScrollBody>
        </SurfaceColorProvider>
      ) : (
        body
      )}

      {footer ? (
        <View className="border-t border-border-dark bg-bg-tint px-5 py-3">{footer}</View>
      ) : null}
    </DialogSurface>
  );
}
