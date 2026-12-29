import type { ReactNode } from 'react';
import { View } from 'react-native';

import { overridable } from '../config/overridable';
import { usePlatedSkin } from '../hooks/usePlatedSkin';
import { useTheme } from '../hooks/useTheme';

export type ModalFooterProps = { children: ReactNode };

function PlatedModalFooter({ children }: ModalFooterProps) {
  const theme = useTheme();
  const skin = usePlatedSkin();

  return (
    <View
      style={{
        borderTopWidth: skin.outline.strong,
        borderColor: skin.tones.dark.outline,
        paddingTop: theme.spacing.padding.base,
      }}
    >
      {children}
      <View style={{ height: theme.spacing.margin.base }} />
    </View>
  );
}

export const ModalFooter = overridable('ModalFooter', PlatedModalFooter);
