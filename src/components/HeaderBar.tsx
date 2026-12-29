import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';
import { MAX_CHROME_FONT_SCALE } from '../theme/fontScale';

import { BackButton } from './BackButton';

export type HeaderBarProps = {
  title: string;
  subtitle?: ReactNode;
  center?: ReactNode;
  actions?: ReactNode;
  onBack?: () => void;
  backTestID?: string;
  testID?: string;
};

export type HeaderBarFrameProps = {
  pushed: boolean;
  testID?: string;
  children: ReactNode;
};

function PlatedHeaderBarFrame({ pushed, testID, children }: HeaderBarFrameProps) {
  const skin = usePlatedSkin();

  return (
    <View
      className={`min-h-14 flex-row items-center gap-2 bg-bg-primary py-2 ${pushed ? 'pl-2 pr-4' : 'px-4'}`}
      style={{
        borderBottomColor: skin.tones.dark.outline,
        borderBottomWidth: skin.outline.regular,
      }}
      testID={testID}
    >
      {children}
    </View>
  );
}

const HeaderBarFrame = overridable('HeaderBar.Frame', PlatedHeaderBarFrame);

export function HeaderBar({
  title,
  subtitle,
  center,
  actions,
  onBack,
  backTestID,
  testID,
}: HeaderBarProps) {
  const theme = useTheme();
  const displayFont = useDisplayFont();
  const pushed = onBack !== undefined;

  return (
    <HeaderBarFrame pushed={pushed} testID={testID}>
      {onBack ? <BackButton onPress={onBack} testID={backTestID} /> : null}
      {center ? (
        <>
          <Text accessibilityRole="header" className="absolute h-px w-px opacity-0">
            {title}
          </Text>
          <View className="min-w-0 flex-1">{center}</View>
        </>
      ) : (
        <View className="min-w-0 flex-1 py-1">
          <Text
            accessibilityRole="header"
            numberOfLines={1}
            maxFontSizeMultiplier={MAX_CHROME_FONT_SCALE}
            className={pushed ? 'text-lg font-semibold' : 'text-2xl font-bold'}
            style={[{ color: theme.colors.text.primary }, displayFont]}
          >
            {title}
          </Text>
          {typeof subtitle === 'string' ? (
            <Text
              numberOfLines={1}
              maxFontSizeMultiplier={MAX_CHROME_FONT_SCALE}
              className="mt-0.5 text-sm text-text-secondary"
            >
              {subtitle}
            </Text>
          ) : (
            subtitle
          )}
        </View>
      )}
      {actions ? <View className="flex-row items-center gap-1">{actions}</View> : null}
    </HeaderBarFrame>
  );
}
