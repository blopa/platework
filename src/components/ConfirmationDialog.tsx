import type { ReactNode } from 'react';
import { ScrollView, Text, useWindowDimensions, View, type ViewStyle } from 'react-native';

import { useLabels } from '../config/hooks';
import { SurfaceColorProvider } from '../context/SurfaceColorContext';
import { useScrollFade } from '../hooks/useScrollFade';
import { useTheme } from '../hooks/useTheme';
import { SkinBox, useSkinInk } from '../skin/SkinBox';
import { Button } from './Button';
import { getButtonBasis } from './buttonMetrics';
import { DialogSurface } from './DialogSurface';

export type ConfirmationVariant = 'destructive' | 'primary' | 'default';

export type ConfirmationDialogProps = {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  onCancel: () => void;
  onConfirm: () => void | Promise<void>;
  variant?: ConfirmationVariant;
  warning?: string | null;
  isLoading?: boolean;
  scrollable?: boolean;
  maxWidth?: number;
  maxHeight?: number;
  children?: ReactNode;
};

function ScrollableMessage({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const { scrollProps, FadeIndicator } = useScrollFade();

  return (
    <View style={{ flexShrink: 1 }}>
      <ScrollView style={{ flexShrink: 1 }} testID="confirmation-modal-scroll" {...scrollProps}>
        <View
          className="gap-6"
          style={{
            padding: theme.spacing.padding['2xl'],
            paddingBottom: theme.spacing.padding.lg,
          }}
        >
          {children}
        </View>
      </ScrollView>
      {FadeIndicator}
    </View>
  );
}

export function ConfirmationDialog({
  title,
  message,
  confirmLabel,
  cancelLabel,
  onCancel,
  onConfirm,
  variant = 'default',
  warning,
  isLoading = false,
  scrollable = false,
  maxWidth,
  maxHeight,
  children,
}: ConfirmationDialogProps) {
  const theme = useTheme();
  const labels = useLabels();
  const warningInk = useSkinInk('warning');
  const { fontScale } = useWindowDimensions();
  const cancelText = cancelLabel || labels.cancel;
  const buttonStyle: ViewStyle = {
    flexBasis: Math.max(
      getButtonBasis(theme, cancelText, { size: 'sm', fontScale }),
      getButtonBasis(theme, confirmLabel, { size: 'sm', fontScale, loading: isLoading })
    ),
    flexGrow: 1,
    flexShrink: 1,
  };

  const messageBlock = (
    <>
      <Text
        className="leading-relaxed"
        style={{
          fontSize: theme.typography.fontSize.sm,
          color: theme.colors.text.secondary,
        }}
      >
        {message}
      </Text>

      {warning ? (
        <SkinBox
          tone="warning"
          nested
          className="rounded-control border-l-4 p-3"
          style={{
            backgroundColor: `${theme.colors.status.warning}10`,
            borderColor: theme.colors.status.warning,
            borderLeftWidth: 4,
          }}
        >
          <Text
            className="text-sm font-medium leading-relaxed"
            style={{
              color: warningInk ?? theme.colors.status.warning,
            }}
          >
            {warning}
          </Text>
        </SkinBox>
      ) : null}
    </>
  );

  const buttons = (
    <View className="flex-row flex-wrap" style={{ gap: theme.spacing.gap.md }}>
      <Button
        label={cancelText}
        variant="outline"
        size="sm"
        width="full"
        style={buttonStyle}
        onPress={onCancel}
        disabled={isLoading}
      />
      <Button
        label={confirmLabel}
        variant={variant === 'destructive' ? 'discard' : 'accent'}
        size="sm"
        width="full"
        style={buttonStyle}
        onPress={onConfirm}
        disabled={isLoading}
        loading={isLoading}
      />
    </View>
  );

  return (
    <DialogSurface
      maxWidth={maxWidth || theme.size['400']}
      maxHeight={scrollable ? maxHeight : undefined}
      flatStyle={{
        backgroundColor: theme.colors.background.card,
        borderColor: theme.colors.border.accent,
        borderRadius: theme.borderRadius.xl,
      }}
      swallowsPress
      decor={[{ shape: 'sparks', tone: 'primary', anchor: 'topRight' }]}
      testID="confirmation-skin-surface"
    >
      <SurfaceColorProvider color={theme.colors.background.card}>
        <View
          style={{
            borderBottomWidth: theme.borderWidth.thin,
            borderBottomColor: theme.colors.border.dark,
          }}
        >
          <View
            style={{
              padding: theme.spacing.padding['2xl'],
              paddingBottom: theme.spacing.padding.lg,
            }}
          >
            <Text
              className="font-bold text-text-primary"
              style={{ fontSize: theme.typography.fontSize.lg }}
            >
              {title}
            </Text>
          </View>
        </View>

        {scrollable ? (
          <>
            <ScrollableMessage>{messageBlock}</ScrollableMessage>
            <View
              className="gap-6"
              style={{
                paddingHorizontal: theme.spacing.padding['2xl'],
                paddingBottom: theme.spacing.padding['2xl'],
              }}
            >
              {children}
              {buttons}
            </View>
          </>
        ) : (
          <View className="gap-6" style={{ padding: theme.spacing.padding['2xl'] }}>
            {messageBlock}
            {children}
            {buttons}
          </View>
        )}
      </SurfaceColorProvider>
    </DialogSurface>
  );
}
