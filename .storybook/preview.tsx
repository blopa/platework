/// <reference types="vite/client" />
import './preview.css';

import type { Decorator, Preview } from '@storybook/react-native-web-vite';
import { View } from 'react-native';

import { type ThemeId, ThemeProvider, useTheme } from '../src';
import { THEME_IDS } from '../theme/registry';

// The same three looks as `examples/expo`: as drawn, softened by skin numbers, and unplated.
const SOFTER_SKIN = {
  cut: { chamfer: 0, slant: 0, jitter: 0 },
  outline: { regular: 1, strong: 2 },
  plateOffset: { sm: 2, md: 3, lg: 4 },
};

function Canvas({ fullscreen, children }: { fullscreen: boolean; children: React.ReactNode }) {
  const theme = useTheme();

  return (
    <View
      style={{
        backgroundColor: theme.colors.background.primary,
        padding: fullscreen ? 0 : 24,
      }}
    >
      {children}
    </View>
  );
}

const withTheme: Decorator = (Story, { globals, parameters }) => (
  <ThemeProvider
    themeId={globals.theme as ThemeId}
    isPlated={globals.look !== 'flat'}
    skin={globals.look === 'softer' ? SOFTER_SKIN : undefined}
    style={{ flex: undefined }}
  >
    <Canvas fullscreen={parameters.layout === 'fullscreen'}>
      <Story />
    </Canvas>
  </ThemeProvider>
);

const preview: Preview = {
  decorators: [withTheme],
  tags: ['autodocs'],
  parameters: {
    options: {
      storySort: {
        order: ['Introduction', 'Showcase', 'Buttons', 'Inputs', 'Selection', 'Cards', 'Stats'],
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'Colour theme',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [...THEME_IDS],
        dynamicTitle: true,
      },
    },
    look: {
      description: 'Shape of the skin',
      toolbar: {
        title: 'Look',
        icon: 'component',
        items: [
          { value: 'plated', title: 'Plated' },
          { value: 'softer', title: 'Softer' },
          { value: 'flat', title: 'Unplated' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'kinetic-scope', look: 'plated' },
};

export default preview;
