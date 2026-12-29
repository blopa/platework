import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { overridable } from '../config/overridable';
import { useDisplayFont } from '../hooks/useDisplayFont';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';

import { BackButton } from './BackButton';

const HEADER_TITLE_BASIS = 140;

export type ModalHeaderProps = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: ReactNode;
};

export type ModalHeaderFrameProps = { children: ReactNode };

function PlatedModalHeaderFrame({ children }: ModalHeaderFrameProps) {
  const skin = usePlatedSkin();

  return (
    <View
      className="border-b border-border-light bg-bg-primary"
      style={{ borderBottomWidth: skin.outline.strong, borderColor: skin.tones.dark.outline }}
    >
      {children}
    </View>
  );
}

function PlatedModalHeaderAccent() {
  const skin = usePlatedSkin();

  return (
    <View
      pointerEvents="none"
      style={{
        backgroundColor: skin.tones.yellow.fill,
        width: 32,
        height: skin.outline.strong,
        marginTop: 4,
      }}
    />
  );
}

const ModalHeaderFrame = overridable('ModalHeader.Frame', PlatedModalHeaderFrame);
const ModalHeaderAccent = overridable('ModalHeader.Accent', PlatedModalHeaderAccent);

export function ModalHeader({ title, subtitle, onBack, right }: ModalHeaderProps) {
  const theme = useTheme();
  const displayFont = useDisplayFont();

  return (
    <ModalHeaderFrame>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: theme.spacing.gap.sm,
          minHeight: theme.size['14'],
          paddingLeft: onBack ? theme.spacing.padding.sm : theme.spacing.padding.base,
          paddingRight: theme.spacing.padding.base,
          paddingVertical: theme.spacing.padding.sm,
        }}
      >
        {onBack ? <BackButton onPress={onBack} /> : null}
        <View style={{ flexGrow: 1, flexShrink: 1, flexBasis: HEADER_TITLE_BASIS }}>
          <Text className="text-lg font-semibold text-text-primary" style={displayFont}>
            {title}
          </Text>
          {title ? <ModalHeaderAccent /> : null}
          {subtitle ? (
            <Text className="mt-0.5 text-sm font-normal text-text-secondary">{subtitle}</Text>
          ) : null}
        </View>
        {right ? <View style={{ marginLeft: 'auto' }}>{right}</View> : null}
      </View>
    </ModalHeaderFrame>
  );
}
